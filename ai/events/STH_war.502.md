# A call for help

- **Type:** Event
- **ID:** `STH_war.502`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.502](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.502)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** A call for help (text key `STH_war.502.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_war_events.txt`

## Description

Our galactic neighbours \[war_defender_country_1.GetName\] have sent out an urgent SOS for help in their ongoing war with \[war_attacker_country.GetName\].

Recent defeats have severelly hit their military and they are at risk of losing the war. They have called on us for help. Should we go to their aid?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"war_sos_help_country"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"war_defender_country"* is set
  - Remember this as target *"war_defender_country_1"*

## Options (2)

1. We will go to their defence.
2. This war is not our concern.

## Option 1 of 2: We will go to their defence.

Button text key: `STH_war.502.a`

### Effects

- Massive Political Bundle: **yes**
- Join War: Event Target:War Defender Country 1
- **Pick a random country:**
  - **Where:**
    - Country flag *"war_defender_country"* is set
  - Trigger event [STH_war.503](https://www.stnewhorizons.org/ai/events/STH_war.503.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"war_attacker_country"* is set
  - Trigger event [STH_war.505](https://www.stnewhorizons.org/ai/events/STH_war.505.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x2)** if
  - Used Naval Capacity Percent: more than 0.7

### Triggers events

- [Aid in our darkest hour](https://www.stnewhorizons.org/ai/events/STH_war.503.md) (`STH_war.503`)
- [\[war_sos_help_country.GetName\] joins the war against us](https://www.stnewhorizons.org/ai/events/STH_war.505.md) (`STH_war.505`)

## Option 2 of 2: This war is not our concern.

Button text key: `STH_war.502.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"war_defender_country"* is set
  - Trigger event [STH_war.504](https://www.stnewhorizons.org/ai/events/STH_war.504.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - Used Naval Capacity Percent: fewer than 0.6

### Triggers events

- [Abandoned by our neighbours](https://www.stnewhorizons.org/ai/events/STH_war.504.md) (`STH_war.504`)

## Triggered By (1)

Events that fire this event:

- [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.501.md) (`STH_war.501`) - via option 1 "Request aid from \[war_sos_help_1.GetName\].", option 2 "Request aid from \[war_sos_help_2.GetName\].", option 3 "Request aid from \[war_sos_help_3.GetName\].", option 4 "Request aid from \[war_sos_help_4.GetName\]."

## Triggers (3)

Events this event fires:

- [Aid in our darkest hour](https://www.stnewhorizons.org/ai/events/STH_war.503.md) (`STH_war.503`) - from option 1
- [Abandoned by our neighbours](https://www.stnewhorizons.org/ai/events/STH_war.504.md) (`STH_war.504`) - from option 2
- [\[war_sos_help_country.GetName\] joins the war against us](https://www.stnewhorizons.org/ai/events/STH_war.505.md) (`STH_war.505`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_war.500`](https://www.stnewhorizons.org/ai/events/STH_war.500.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war.500`](https://www.stnewhorizons.org/ai/events/STH_war.500.md)
- depth 1: [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.501.md) (`STH_war.501`)
- depth 2: [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.502.md) (`STH_war.502`) <- **this event**
- depth 3: [Aid in our darkest hour](https://www.stnewhorizons.org/ai/events/STH_war.503.md) (`STH_war.503`)
- depth 3: [Abandoned by our neighbours](https://www.stnewhorizons.org/ai/events/STH_war.504.md) (`STH_war.504`)
- depth 3: [\[war_sos_help_country.GetName\] joins the war against us](https://www.stnewhorizons.org/ai/events/STH_war.505.md) (`STH_war.505`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
