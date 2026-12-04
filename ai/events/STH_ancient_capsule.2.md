# Investigate the Capsule

- **Type:** Event
- **ID:** `STH_ancient_capsule.2`
- **Listed in:** [Events > STH_ancient_capsule](https://www.stnewhorizons.org/ai/events/groups/sth-ancient-capsule.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ancient_capsule&selectedEvent=STH_ancient_capsule.2](https://www.stnewhorizons.org/events.html?namespace=STH_ancient_capsule&selectedEvent=STH_ancient_capsule.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_ancient_capsule` (faction: generic, category: anomaly, 9 events)
- **Title:** Investigate the Capsule (text key `STH_ancient_capsule.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_ancientCapsule2` ([image](https://www.stnewhorizons.org/pictures/ancientCapsule2.webp))
- **Source file:** `STH_anomaly_ancientCapsule.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[Root.GetFleetName\]'s chief engineer has successfully modified the capsule's orbit with the \[Root.Owner.GetTractorBeam\].

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] leads an away team beamed aboard. Confirming the capsule to be of \[Root.Owner.GetSpeciesName\] origin, \[Root.Leader.GetSheHe\] discovers a number of ancient cryogenic hibernation chambers. Several appear to be occupied.

Further investigation reveals that the capsule occupants were all declared dead hundreds of years prior, though the \[Root.GetFleetName\]'s doctor believes they can be revived and cured with modern medical techniques.

**Condition** (this text is used if):

- **The owner:**
  - Is not a Machine Empire

## Description variant 2 of 2

The \[Root.GetFleetName\]'s chief engineer has successfully modified the capsule's orbit with the \[Root.Owner.GetTractorBeam\].

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] leads an away team beamed aboard. Confirming the capsule to be of \[Root.Owner.GetSpeciesName\] origin, \[Root.Leader.GetSheHe\] discovers a number of ancient storage chambers. Several appear to be occupied.

Further investigation reveals that the capsule occupants were all registered as dismantled hundreds of years prior, though the \[Root.GetFleetName\]'s chief engineer believes they can be repaired.

**Condition** (this text is used if):

- **The owner:**
  - Is a Machine Empire

## Options (4)

1. Awaken the capsule occupants.
2. Let them rest in peace.
3. Repair the capsule occupants.
4. Leave them be.

## Option 1 of 4: Awaken the capsule occupants.

Button text key: `STH_ancient_capsule.2.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is not a Machine Empire

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_ancient_capsule.10](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.10.md)
    - **10:**
      - Trigger event [STH_ancient_capsule.11](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.11.md)
    - **10:**
      - Trigger event [STH_ancient_capsule.12](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.12.md)
    - **10:**
      - Trigger event [STH_ancient_capsule.13](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.13.md)

### Triggers events

- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.10.md) (`STH_ancient_capsule.10`)
- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.11.md) (`STH_ancient_capsule.11`)
- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.12.md) (`STH_ancient_capsule.12`)
- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.13.md) (`STH_ancient_capsule.13`)

## Option 2 of 4: Let them rest in peace.

Button text key: `STH_ancient_capsule.2.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Is not a Machine Empire

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ancient_capsule.21](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.21.md)

### Triggers events

- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.21.md) (`STH_ancient_capsule.21`)

## Option 3 of 4: Repair the capsule occupants.

Button text key: `STH_ancient_capsule.2.a.machine`

### Shows if

The option is only shown if:

- **The owner:**
  - Is a Machine Empire

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_ancient_capsule.10](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.10.md)
    - **10:**
      - Trigger event [STH_ancient_capsule.11](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.11.md)
    - **10:**
      - Trigger event [STH_ancient_capsule.12](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.12.md)
    - **10:**
      - Trigger event [STH_ancient_capsule.13](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.13.md)

### Triggers events

- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.10.md) (`STH_ancient_capsule.10`)
- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.11.md) (`STH_ancient_capsule.11`)
- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.12.md) (`STH_ancient_capsule.12`)
- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.13.md) (`STH_ancient_capsule.13`)

## Option 4 of 4: Leave them be.

Button text key: `STH_ancient_capsule.2.b.machine`

### Shows if

The option is only shown if:

- **The owner:**
  - Is a Machine Empire

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ancient_capsule.21](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.21.md)

### Triggers events

- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.21.md) (`STH_ancient_capsule.21`)

## Triggered By (1)

Events that fire this event:

- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.1.md) (`STH_ancient_capsule.1`) - via option 1 "Prepare the \[Root.Owner.GetTractorBeam\]."

## Triggers (5)

Events this event fires:

- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.10.md) (`STH_ancient_capsule.10`) - from option 1, option 3
- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.11.md) (`STH_ancient_capsule.11`) - from option 1, option 3
- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.12.md) (`STH_ancient_capsule.12`) - from option 1, option 3
- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.13.md) (`STH_ancient_capsule.13`) - from option 1, option 3
- [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.21.md) (`STH_ancient_capsule.21`) - from option 2, option 4

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.1.md) (`STH_ancient_capsule.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.1.md) (`STH_ancient_capsule.1`)
- depth 1: [Investigate the Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.2.md) (`STH_ancient_capsule.2`) <- **this event**
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.10.md) (`STH_ancient_capsule.10`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.11.md) (`STH_ancient_capsule.11`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.12.md) (`STH_ancient_capsule.12`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.13.md) (`STH_ancient_capsule.13`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.21.md) (`STH_ancient_capsule.21`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
