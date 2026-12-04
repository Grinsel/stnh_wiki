# Lost City of B'hala

- **Type:** Event
- **ID:** `STH_bajoran_flavour.201`
- **Listed in:** [Events > STH_bajoran_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_flavour&selectedEvent=STH_bajoran_flavour.201](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_flavour&selectedEvent=STH_bajoran_flavour.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_flavour` (faction: bajoran, category: misc, 7 events)
- **Title:** Lost City of B'hala (text key `STH_bajoran_flavour.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_flavour_events.txt`

## Description

With the unearthing of B'hala complete, Ranjen \[bhala_discoverer.GetName\] has again been contacted by the Prophets. Warning \[bhala_discoverer.GetHerHim\] that the \[Root.GetName\]'s engagement with the galactic community would place \[From.GetName\] at risk, Ranjen \[bhala_discoverer.GetName\] described swarms of locusts from the stars descending down to consume \[From.GetName\].

The government is split over how to react to the revelation. While \[bhala_discoverer.GetName\] visions proved true in locating B'hala, not everyone is prepared to abandon the \[Root.GetName\]'s interstellar agreements and withdraw into isolation.

## Options (2)

1. If it is the will of the Prophets.
2. \[From.GetName\] will honour its commitments to our allies.

## Option 1 of 2: If it is the will of the Prophets.

Button text key: `STH_bajoran_flavour.201.a`

### Effects

- **Activate Saved Leader:**
  - Key: Bhala Discoverer
  - **Effect:**
    - +50 Set Age
    - Remember this globally as target *"bhala_discoverer"*
- ***Behind the scenes:***
  - **Every Relation:**
    - **Where:**
      - Has Normal Events: **yes**
    - Trigger event [STH_bajoran_flavour.202](https://www.stnewhorizons.org/ai/events/STH_bajoran_flavour.202.md) after 3 days
- **Leave Alliance:**
  - Override Requirements: **yes**
  - Apply Opinion Penalty: **no**

### Triggers events

- [\[From.GetName\] Isolation](https://www.stnewhorizons.org/ai/events/STH_bajoran_flavour.202.md) (`STH_bajoran_flavour.202`)

## Option 2 of 2: \[From.GetName\] will honour its commitments to our allies.

Button text key: `STH_bajoran_flavour.201.b`

### Effects

- Apply modifier **"Ignored Prophecy"** for 720 days
- ***Behind the scenes:***
  - Remove Saved Leader: Bhala Discoverer

## Triggers (1)

Events this event fires:

- [\[From.GetName\] Isolation](https://www.stnewhorizons.org/ai/events/STH_bajoran_flavour.202.md) (`STH_bajoran_flavour.202`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Lost City of B'hala](https://www.stnewhorizons.org/ai/events/STH_bajoran_flavour.201.md) (`STH_bajoran_flavour.201`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Lost City of B'hala](https://www.stnewhorizons.org/ai/events/STH_bajoran_flavour.201.md) (`STH_bajoran_flavour.201`) <- **this event**
- depth 1: [\[From.GetName\] Isolation](https://www.stnewhorizons.org/ai/events/STH_bajoran_flavour.202.md) (`STH_bajoran_flavour.202`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
