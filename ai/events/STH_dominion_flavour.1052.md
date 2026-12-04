# The Great Link

- **Type:** Event
- **ID:** `STH_dominion_flavour.1052`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1052](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1052)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** The Great Link (text key `STH_dominion_flavour.1052.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

We have successfully exfiltrated the Changeling posing as the \[From.Owner.GetName\] leader \[From.GetName\]. On returning to the Link, the Changeling has brought a wealth of intelligence to be reviewed.

## Trigger Conditions

The event can only fire if:

- The source exists

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_dominion_flavour.1052.a`

### Effects

- **The source:**
  - Root Get Exfiltration Bonus: **yes**

## Triggered By (1)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1050.md) (`STH_dominion_flavour.1050`) - via option 1 "Exfiltrate \[exfiltrationTarget1.GetName\] from \[exfiltrationTarget1.Owner.GetName\]. (\[exfiltrationTarget1.GetTitle\])", option 2 "Exfiltrate \[exfiltrationTarget2.GetName\] from \[exfiltrationTarget2.Owner.GetName\]. (\[exfiltrationTarget2.GetTitle\])", option 3 "Exfiltrate \[exfiltrationTarget3.GetName\] from \[exfiltrationTarget3.Owner.GetName\]. (\[exfiltrationTarget3.GetTitle\])", option 4 "Exfiltrate \[exfiltrationTarget4.GetName\] from \[exfiltrationTarget4.Owner.GetName\]. (\[exfiltrationTarget4.GetTitle\])"

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)
- depth 12: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1050.md) (`STH_dominion_flavour.1050`)
- depth 13: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1052.md) (`STH_dominion_flavour.1052`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
