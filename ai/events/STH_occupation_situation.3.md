# Time to put the Bajoran's to Work

- **Type:** Event
- **ID:** `STH_occupation_situation.3`
- **Listed in:** [Events > STH_occupation_situation](groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.3](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Time to put the Bajoran's to Work (text key `STH_occupation_situation.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cardassiaPrime` ([image](https://www.stnewhorizons.org/pictures/cardassiaPrime.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Citizens from across the Union grow eager for Central Command to put our newest acquisition to good use, the fertile lands and rich mineral deposits of Bajor are ripe for use by the hardworking Cardassian's in need of the bounty.

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **yes**
- Country flag *"cardassian_union"* is set
- Bajoran Occupation Can Start Situation: **yes**

## Options (1)

1. Send in an occupation force.

## Option 1 of 1: Send in an occupation force.

Button text key: `STH_occupation_situation.3.a`

### Effects

- Trigger event [STH_occupation_situation.11](STH_occupation_situation.11.md) after 30 days

### Triggers events

- [A Prefect for Bajor](STH_occupation_situation.11.md) (`STH_occupation_situation.11`)

## Triggers (1)

Events this event fires:

- [A Prefect for Bajor](STH_occupation_situation.11.md) (`STH_occupation_situation.11`) - from option 1

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](STH_occupation_situation.3.md) (`STH_occupation_situation.3`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Time to put the Bajoran's to Work](STH_occupation_situation.3.md) (`STH_occupation_situation.3`) <- **this event**
- depth 1: [A Prefect for Bajor](STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [The Occupation](STH_occupation_situation.12.md) (`STH_occupation_situation.12`)
- depth 3: [Cardassian Occupation Begins](STH_occupation_situation.13.md) (`STH_occupation_situation.13`)
- depth 3: [`STH_occupation_situation.2003`](STH_occupation_situation.2003.md)
- depth 2: [Bajor belongs to us](STH_occupation_situation.1000.md) (`STH_occupation_situation.1000`)
- depth 2: [`STH_occupation_situation.2000`](STH_occupation_situation.2000.md)
- depth 2: [Bajor belongs to us](STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [Cardassia annexes Bajor](STH_occupation_situation.9.md) (`STH_occupation_situation.9`)
- depth 3: [`STH_war.9971`](STH_war.9971.md)
- depth 4: [The Occupation of Bajor is over](STH_occupation_situation.101.md) (`STH_occupation_situation.101`)
- depth 4: [`STH_borg.5000`](STH_borg.5000.md)
- depth 4: [`STH_borg_story.10`](STH_borg_story.10.md)
- depth 4: [`STH_confederacy_flavour.1`](STH_confederacy_flavour.1.md)
- depth 4: [`STH_dominion_story.318`](STH_dominion_story.318.md)
- depth 4: [`STH_dominion_story.319`](STH_dominion_story.319.md)
- depth 4: [`STH_klingon_houses.3051`](STH_klingon_houses.3051.md)
- depth 4: [`STH_klingon_mechanics.161`](STH_klingon_mechanics.161.md)
- depth 4: [Broken Mirror](STH_mirror_invasion.90.md) (`STH_mirror_invasion.90`)
- depth 4: [`STH_onaction.6750`](STH_onaction.6750.md)
- depth 4: [`STH_undine_mechanics.5000`](STH_undine_mechanics.5000.md)
- depth 4: [Victory](STH_undine_story.24.md) (`STH_undine_story.24`)
- depth 4: [`STH_war.999`](STH_war.999.md)
- depth 4: [`STH_war.994`](STH_war.994.md)
- depth 5: [The Occupation of Bajor is over](STH_occupation_situation.103.md) (`STH_occupation_situation.103`)
- depth 5: [Cardassian Forces defeated](STH_occupation_situation.112.md) (`STH_occupation_situation.112`)
- depth 5: [Borg Transwarp Node Discovered](STH_borg.5001.md) (`STH_borg.5001`)
- depth 5: [The spoils of war](STH_confederacy_flavour.2.md) (`STH_confederacy_flavour.2`)
- depth 5: [A good day to die](STH_confederacy_flavour.3.md) (`STH_confederacy_flavour.3`)
- depth 5: [The Rules of Battle](STH_confederacy_flavour.4.md) (`STH_confederacy_flavour.4`)
- depth 5: [Live long and prosper?](STH_confederacy_flavour.5.md) (`STH_confederacy_flavour.5`)
- depth 5: [Resistance is not so futile after all](STH_confederacy_flavour.6.md) (`STH_confederacy_flavour.6`)
- depth 5: [Basking in our glory](STH_confederacy_flavour.7.md) (`STH_confederacy_flavour.7`)
- depth 5: [`STH_dominion_story.3181`](STH_dominion_story.3181.md)
- depth 5: [Dominion War Won](STH_dominion_story.320.md) (`STH_dominion_story.320`)
- depth 5: [Dominion War Lost](STH_dominion_story.321.md) (`STH_dominion_story.321`)
- depth 5: [`STH_dominion_story.3191`](STH_dominion_story.3191.md)
- depth 5: [Honours of the War](STH_klingon_houses.3053.md) (`STH_klingon_houses.3053`)
- depth 5: [A House Claims War Spoils](STH_klingon_houses.3054.md) (`STH_klingon_houses.3054`)
- depth 5: [`STH_klingon_houses.3055`](STH_klingon_houses.3055.md)
- depth 5: [`STH_klingon_houses.3056`](STH_klingon_houses.3056.md)
- depth 5: [`STH_war.9951`](STH_war.9951.md)
- depth 5: [`STH_war.9961`](STH_war.9961.md)
- depth 5: [`STH_mirror_invasion.99`](STH_mirror_invasion.99.md)
- depth 5: [The Undine Rifts](STH_undine_mechanics.5001.md) (`STH_undine_mechanics.5001`)
- depth 5: [Gomtuu defeated](STH_undine_story.2006.md) (`STH_undine_story.2006`)
- depth 5: [Safe Return of Our Missing Crew](STH_war.15.md) (`STH_war.15`)
- depth 5: [`STH_war.998`](STH_war.998.md)
- depth 5: [Safe Return of Our Missing Crew](STH_war.26.md) (`STH_war.26`)
- depth 6: [Borg Technology Investigated](STH_relics_flavour.2160.md) (`STH_relics_flavour.2160`)
- depth 6: [`STH_dominion_story.355`](STH_dominion_story.355.md)
- depth 6: [`STH_klingon_mechanics.162`](STH_klingon_mechanics.162.md)
- depth 6: [The Undine Rifts](STH_undine_mechanics.5002.md) (`STH_undine_mechanics.5002`)
- depth 6: [`STH_war.14`](STH_war.14.md)
- depth 6: [Crew Rescued from Planet](STH_war.24.md) (`STH_war.24`)
- depth 6: [Ship Repaired Successfully](STH_war.28.md) (`STH_war.28`)
- depth 6: [Unable to Repair Ship](STH_war.29.md) (`STH_war.29`)
- depth 6: [Ship Explodes with Repair Crew Onboard](STH_war.30.md) (`STH_war.30`)
- depth 7: [Scientists Assimilated](STH_relics_flavour.2161.md) (`STH_relics_flavour.2161`)
- depth 7: [`STH_dominion_story.3551`](STH_dominion_story.3551.md)
- depth 7: [`STH_war.23`](STH_war.23.md)
- depth 7: [Ship Salvage Operation](STH_war.27.md) (`STH_war.27`)
- depth 8: [A free Cardassia](STH_dominion_story.356.md) (`STH_dominion_story.356`)
- depth 8: [Abandon Cardassia](STH_dominion_story.357.md) (`STH_dominion_story.357`)
- depth 9: [`STH_fix.86`](STH_fix.86.md)

---

[Events index](index.md) | [All areas](../index.md)
