# Praxis Mining Operations

- **Type:** Event
- **ID:** `STH_klingon_flavour.6`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.6](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** Praxis Mining Operations (text key `STH_klingon_flavour.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_praxis1` ([image](https://www.stnewhorizons.org/pictures/praxis1.webp))
- **Source file:** `STH_klingon_flavour_events.txt`

## Description

The representatives of the Imperial Mining Guild gather in the Great Hall, waiting for \[Root.GetRulerTitle\] \[Root.GetRulerName\] to enter. They exchange excited whispers until at last the Imperial herald announces the \[Root.GetRulerTitle\]'s arrival.

'Your guild requested this hearing with great urgency,' \[Root.GetRulerName\] says to the group. 'Tell me what is so important.'

The guildsmen look to the leader of their delegation, an ancient white haired Klingon with arms thick from years of labour.

'We believe we may have found an opportunity to bolster our war capacity. Praxis has vast, untapped mineral and energy potential. Our proposal is here on this datapad, but we think you'll agree that this can give the Empire a clear advantage.'

\[Root.GetRulerName\] takes the datapad and begins to read.

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **no**
- Years passed: at least 90
- Country flag *"klingon_empire"* is set
- **None of these:**
  - Country flag *"praxis_no_mining"* is set
  - Country flag *"qonosSystemPraxisDestroyed"* is set
  - Country flag *"qonosSystemPraxisMined"* is set
- **Any Planet Within Border:**
  - Has Carrier Flag: QonosSystemPraxis
  - Has Mining Station: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: QonosSystemPraxis
  - Remember this as target *"qonosSystemPraxis"*

## Options (3)

1. Intensify mining operations.
2. Do nothing for now.
3. Klingons do not mine!

## Option 1 of 3: Intensify mining operations.

Button text key: `STH_klingon_flavour.6.a`

### Effects

- Large Fixed Minerals Cost: **yes**
- **Target "qonosSystemPraxis":**
  - Add deposit: **Ancient Energy Source**
  - Add deposit: **Ancient Energy Source**
- ***Behind the scenes:***
  - Set country flag *"qonosSystemPraxisMined"*
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `add = 10000`
        - Global flag *"galactic_war_YES"* is set
      - Trigger event [STH_klingon_flavour.7](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.7.md) after 10000 days (random delay up to 500 days)
    - **50:**
      - Trigger event [STH_klingon_flavour.6](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.6.md) after 10000 days (random delay up to 500 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`
- **More likely (x1000)** if Canon Mode Activated:

### Triggers events

- [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.6.md) (`STH_klingon_flavour.6`)
- [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.7.md) (`STH_klingon_flavour.7`)

### Flags set

`qonosSystemPraxisMined`

## Option 2 of 3: Do nothing for now.

Button text key: `STH_klingon_flavour.6.b`

## Option 3 of 3: Klingons do not mine!

Button text key: `STH_klingon_flavour.6.c`

### Effects

- Set country flag *"praxis_no_mining"*

### Flags set

`praxis_no_mining`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.6.md) (`STH_klingon_flavour.6`) - via option 1 "Intensify mining operations."

## Triggers (2)

Events this event fires:

- [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.6.md) (`STH_klingon_flavour.6`) - from option 1
- [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.7.md) (`STH_klingon_flavour.7`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_flavour.13`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.13.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_flavour.13`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.13.md)
- depth 1: [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.7.md) (`STH_klingon_flavour.7`)
- depth 2: [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.6.md) (`STH_klingon_flavour.6`) <- **this event**

## Flags set by this event

`praxis_no_mining`, `qonosSystemPraxisMined`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
