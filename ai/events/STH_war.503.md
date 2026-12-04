# Aid in our darkest hour

- **Type:** Event
- **ID:** `STH_war.503`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.503](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.503)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Aid in our darkest hour (text key `STH_war.503.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_war_events.txt`

## Description

After some deliberation it looks like \[war_sos_help_country.GetName\] has agreed to come to our aid and join the war alongside us.

Hopefully our combined forces will be able to turn the tide of this war and help us win.

## Options (1)

1. Let's win this war.

## Option 1 of 1: Let's win this war.

Button text key: `STH_war.503.a`

## Triggered By (1)

Events that fire this event:

- [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.502.md) (`STH_war.502`) - via option 1 "We will go to their defence."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_war.500`](https://www.stnewhorizons.org/ai/events/STH_war.500.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war.500`](https://www.stnewhorizons.org/ai/events/STH_war.500.md)
- depth 1: [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.501.md) (`STH_war.501`)
- depth 2: [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.502.md) (`STH_war.502`)
- depth 3: [Aid in our darkest hour](https://www.stnewhorizons.org/ai/events/STH_war.503.md) (`STH_war.503`) <- **this event**
- depth 3: [Abandoned by our neighbours](https://www.stnewhorizons.org/ai/events/STH_war.504.md) (`STH_war.504`)
- depth 3: [\[war_sos_help_country.GetName\] joins the war against us](https://www.stnewhorizons.org/ai/events/STH_war.505.md) (`STH_war.505`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
