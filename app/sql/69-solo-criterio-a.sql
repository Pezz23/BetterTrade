-- 69 · «E se avessi giocato solo il criterio A?» (30/11/2026)
--
-- Mattia: *"seguo le partite A ma aggiungo anche partite manualmente. Vorrei
-- una visione di cosa sarebbe successo se seguivo solo il filtro A"*, dal 4/11,
-- dentro Archivio. Scelta (a): gli STESSI passi, tenendo solo le gambe A, con
-- la stessa puntata.
--
-- Questa funzione LEGGE e basta: per ogni passo deciso torna puntata, risultato
-- vero (rettifica compresa) e le gambe coi numeri del momento e il risultato.
-- Il conto «solo A» lo fa `lib/soloA.js`, perché la regola dell'esito
-- (`giocataArrivata`) e quella del viola (`eCriterioA`) stanno in JavaScript e
-- non si riscrivono in SQL.
--
-- ⚠️ Gli stessi passi e la stessa riservatezza di `statistiche_rtw` (sql/66):
-- il superadmin e gli aiutanti (p_banco) vedono il banco intero, chi segue
-- solo la propria parte — puntata e rettifica sue.

create or replace function public.solo_criterio_a(p_banco boolean default false)
returns jsonb language sql stable security definer set search_path = public as $$
  with me as (
    select case when p_banco and public.sono_aiutante() then public.id_superadmin() else public.mio_user_id() end id,
      public.mio_ruolo() = 'superadmin' or (p_banco and public.sono_aiutante()) sa
  ),
  passi as (
    select p.id, p.deciso_il, p.esito, p.quota, p.cashout,
      case when s.banco and not (select sa from me)
        then (select b.puntata from banco_puntate b where b.passo_id = p.id and b.user_id = (select id from me))
        else p.posta end puntata
    from scalata_passi p join scalate s on s.id = p.scalata_id
    where p.esito <> 'aperto'
      and p.deciso_il >= greatest(timestamptz '2026-11-04 00:00:00+01',
        (select max(r.fatta_il) from scalata_ricariche r where r.user_id = (select id from me) and r.nota = 'azzeramento'))
      and ((s.banco and ((select sa from me)
             or exists (select 1 from banco_puntate b where b.passo_id = p.id and b.user_id = (select id from me))))
           or (not s.banco and s.user_id = (select id from me)))
  )
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', x.id, 'quando', x.deciso_il, 'esito', x.esito, 'quota', x.quota, 'cashout', x.cashout,
    'puntata', x.puntata,
    'vero', case x.esito when 'vinto' then round(x.puntata * (x.quota - 1), 2) else -x.puntata end
      + coalesce((select sum(r.importo) from scalata_ricariche r where r.passo_id = x.id
          and ((select sa from me) or r.user_id = (select id from me))), 0),
    'gambe', coalesce((select jsonb_agg(jsonb_build_object(
        'casa', g.casa, 'trasferta', g.trasferta, 'giocata', g.giocata, 'quota', g.quota,
        'att', g.att, 'scelta', g.scelta, 'vpm', g.vpm,
        'gol_casa', pa.gol_casa, 'gol_trasferta', pa.gol_trasferta) order by g.id)
      from scalata_gambe g
      left join prossime_partite pr on pr.id = g.prossima_id
      left join partite pa on pa.id = pr.partita_id
      where g.passo_id = x.id), '[]'::jsonb)
  ) order by x.deciso_il, x.id), '[]'::jsonb)
  from passi x where x.puntata is not null;
$$;
revoke all on function public.solo_criterio_a(boolean) from public, anon;
grant execute on function public.solo_criterio_a(boolean) to authenticated;
