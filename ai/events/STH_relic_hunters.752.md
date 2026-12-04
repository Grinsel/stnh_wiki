# It's a fake!

- **Type:** Event
- **ID:** `STH_relic_hunters.752`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.752](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.752)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** It's a fake! (text key `STH_relic_hunters.steal_event.title_fake`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_timecrystal` ([image](https://www.stnewhorizons.org/pictures/time_crystal.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

While sifting through the loot, one of the relics appears to be damaged during the return to the ship. Upon closer examination, it is revealed to be a fake artifact! Frantic examination of the rest of the loot turns up only a few real relics in the entire haul! Fortunately, the ship was able to evade any patrols after leaving orbit of \[STH_relic_hunters_mark_country.Capital.GetName\], and are now on their way back to the \[STH_relic_hunters_hiring_country.GetName\].

## Options (1)

1. Onwards!

## Option 1 of 1: Onwards!

Button text key: `STH_relic_hunters.steal_event.onwards`

### Effects

- Set country flag *"STH_relic_hunters_team_rewards_fake_relics"*
- Trigger event [STH_relic_hunters.759](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.759.md) after 31 days

### Triggers events

- [A Successful Heist!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.759.md) (`STH_relic_hunters.759`)

### Flags set

`STH_relic_hunters_team_rewards_fake_relics`

## Triggered By (1)

Events that fire this event:

- [Execution Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.750.md) (`STH_relic_hunters.750`) - via option 1 "Let's take a look!"

## Triggers (1)

Events this event fires:

- [A Successful Heist!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.759.md) (`STH_relic_hunters.759`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`)
- depth 5: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.712.md) (`STH_relic_hunters.712`)
- depth 6: [Attemted theft stopped!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md) (`STH_relic_hunters.7000`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.756.md) (`STH_relic_hunters.756`)
- depth 8: [It's a fake!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.751.md) (`STH_relic_hunters.751`)
- depth 9: [Execution Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.750.md) (`STH_relic_hunters.750`)
- depth 10: [It's a fake!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.752.md) (`STH_relic_hunters.752`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_rewards_fake_relics`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
