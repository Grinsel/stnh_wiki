# Report from Bajor

- **Type:** Event
- **ID:** `STH_occupation_situation.15`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.15](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Report from Bajor (text key `STH_occupation_situation.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `cardassian_station_room` ([image](https://www.stnewhorizons.org/pictures/cardassian_station_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Greetings \[Root.GetLeaderTitle\] \[Root.GetLeaderName\], I bring you the latest progress report from our operations on Bajor and I am pleased to say that all is going well, production targets are being met and the locals are providing little resistance. Bajor continues to be a rich source of resource for Cardassia.

## Description variant 2 of 4

Greetings \[Root.GetLeaderTitle\] \[Root.GetLeaderName\], I bring you the latest progress report from our operations on Bajor and we continue to see a rich production of minerals and food from our mining operations across the planet, with our production targets being consistently met. Our contacts within the Obsidian Order have started to report signs of malconent from the locals, but they remain unfocused and mostly just noise.

## Description variant 3 of 4

Time for another report \[Root.GetLeaderTitle\] \[Root.GetLeaderName\], whilst operations continue with typical Cardassian efficiency the ungrateful locals continue to cause some... minor concerns, nothing that our local troops cannot handle, but it has hampered some of our production targets.

## Description variant 4 of 4

I have little time for this \[Root.GetLeaderTitle\] \[Root.GetLeaderName\], but as requested the local insurgents continue to make a nuisance of themselves, nothing that we cannot handle, but had I been given the funding required I would have quite easily dispatched these Bajoran pesks. The complete pacification of the native population maybe our most effective solution...

## Trigger Conditions

The event can only fire if:

- Country flag *"cardassian_union"* is set
- Is player-controlled
- **Not:** Country flag *"situation_bajoran_occupation_prefect_no"* is set
- **For any subject where:**
  - Country flag *"bajoran_republic"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remember this as target *"bajor_target"*
- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Cardassian Prefect**
  - Remember this as target *"bajoran_occupation_prefect"*

## Options (3)

1. Collect Resource Shipment.
2. Change Prefect.
3. Close Report.

## Option 1 of 3: Collect Resource Shipment.

Button text key: `STH_occupation_situation.15.e`

### Effects

- Trigger event [STH_occupation_situation.17](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.17.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Harvest Resources](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.17.md) (`STH_occupation_situation.17`)

## Option 2 of 3: Change Prefect.

Button text key: `STH_occupation_situation.15.g`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Trigger event [STH_occupation_situation.16](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.16.md)

### Triggers events

- [A New Bajoran Prefect](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.16.md) (`STH_occupation_situation.16`)

## Option 3 of 3: Close Report.

Button text key: `STH_occupation_situation.15.h`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggered By (1)

Events that fire this event:

- [Harvest Resources](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.17.md) (`STH_occupation_situation.17`) - via option 2 "Back."

## Triggers (2)

Events this event fires:

- [A New Bajoran Prefect](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.16.md) (`STH_occupation_situation.16`) - from option 2
- [Harvest Resources](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.17.md) (`STH_occupation_situation.17`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Report from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.15.md) (`STH_occupation_situation.15`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Report from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.15.md) (`STH_occupation_situation.15`) <- **this event**
- depth 1: [A New Bajoran Prefect](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.16.md) (`STH_occupation_situation.16`)
- depth 1: [Harvest Resources](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.17.md) (`STH_occupation_situation.17`)
- depth 2: [Resource Collection](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.18.md) (`STH_occupation_situation.18`)
- depth 3: [Resource Collection](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.19.md) (`STH_occupation_situation.19`)
- depth 3: [STH_occupation_situation.20.name](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.20.md) (`STH_occupation_situation.20`)
- depth 3: [STH_occupation_situation.21.name](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.21.md) (`STH_occupation_situation.21`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
