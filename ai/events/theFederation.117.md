# Time to join the Federation

- **Type:** Event
- **ID:** `theFederation.117`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.117](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.117)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Time to join the Federation (text key `theFederation.117.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationSigned` ([image](https://www.stnewhorizons.org/pictures/federationSigned.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

After years of negotiating and debating with the United Federation of Planets, all that now remains is to sign the Federation charter and become a member world and part of the Federation.

## Options (2)

1. Become a Member World.
2. Reject the Federation.

## Option 1 of 2: Become a Member World.

Button text key: `theFederation.117.a`

### Effects

- **The source:**
  - Trigger event [theFederation.118](https://www.stnewhorizons.org/ai/events/theFederation.118.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.118.md) (`theFederation.118`)

## Option 2 of 2: Reject the Federation.

Button text key: `theFederation.117.b`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **The source:**
  - Trigger event [theFederation.119](https://www.stnewhorizons.org/ai/events/theFederation.119.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)

## Triggers (2)

Events this event fires:

- [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.118.md) (`theFederation.118`) - from option 1
- [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`) - from option 2

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`) <- **this event**
- depth 1: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.118.md) (`theFederation.118`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [`theFederation.1219`](https://www.stnewhorizons.org/ai/events/theFederation.1219.md)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [Metaphasic Particles Collector](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1002.md) (`STH_relics_flavour.1002`)
- depth 6: [Risian Gift](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.902.md) (`STH_relics_flavour.902`)
- depth 6: [Xahean Ingenuity](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.952.md) (`STH_relics_flavour.952`)
- depth 6: [`theFederation.1500`](https://www.stnewhorizons.org/ai/events/theFederation.1500.md)
- depth 6: [`theFederation.1501`](https://www.stnewhorizons.org/ai/events/theFederation.1501.md)
- depth 6: [`theFederation.1502`](https://www.stnewhorizons.org/ai/events/theFederation.1502.md)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [`theFederation.1011`](https://www.stnewhorizons.org/ai/events/theFederation.1011.md)
- depth 7: [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.51.md) (`STH_synthetics.51`)
- depth 7: [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.53.md) (`STH_synthetics.53`)
- depth 7: [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.52.md) (`STH_synthetics.52`)
- depth 7: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)
- depth 8: [`STH_synthetics.50`](https://www.stnewhorizons.org/ai/events/STH_synthetics.50.md)
- depth 8: [`STH_synthetics.49`](https://www.stnewhorizons.org/ai/events/STH_synthetics.49.md)
- depth 8: [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`)
- depth 8: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.102.md) (`STH_synthetics.102`)
- depth 8: [Machine Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_synthetics.104.md) (`STH_synthetics.104`)
- depth 8: [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.200.md) (`STH_synthetics.200`)
- depth 8: [`STH_synthetics.204`](https://www.stnewhorizons.org/ai/events/STH_synthetics.204.md)
- depth 9: [`STH_synthetics.48`](https://www.stnewhorizons.org/ai/events/STH_synthetics.48.md)
- depth 9: [Planet of Androids found on Coppelius](https://www.stnewhorizons.org/ai/events/STH_synthetics.101.md) (`STH_synthetics.101`)
- depth 9: [The Old Machines](https://www.stnewhorizons.org/ai/events/STH_synthetics.208.md) (`STH_synthetics.208`)
- depth 9: [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.57.md) (`STH_synthetics.57`)
- depth 9: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.33.md) (`STH_hero_leader.33`)
- depth 9: [The Star Gazer](https://www.stnewhorizons.org/ai/events/STH_synthetics.304.md) (`STH_synthetics.304`)
- depth 9: [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.201.md) (`STH_synthetics.201`)
- depth 9: [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.206.md) (`STH_synthetics.206`)
- depth 9: [`STH_synthetics.202`](https://www.stnewhorizons.org/ai/events/STH_synthetics.202.md)
- depth 9: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.205.md) (`STH_synthetics.205`)
- depth 10: [Coppelius Colony Destroyed](https://www.stnewhorizons.org/ai/events/STH_synthetics.210.md) (`STH_synthetics.210`)
- depth 10: [Coppelius Colony Destroyed](https://www.stnewhorizons.org/ai/events/STH_synthetics.212.md) (`STH_synthetics.212`)
- depth 10: [`STH_synthetics.214`](https://www.stnewhorizons.org/ai/events/STH_synthetics.214.md)
- depth 10: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.203.md) (`STH_synthetics.203`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
