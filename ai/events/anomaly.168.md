# Old Gods: Revelation

- **Type:** Event
- **ID:** `anomaly.168`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.168](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.168)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Old Gods: Revelation (text key `anomaly.168.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_metropolis` ([image](https://www.stnewhorizons.org/pictures/metropolis.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The complete doctrine of the gods - for that is how we believe the recovered texts should be regarded - is as revelatory to us as it is devastating to the fantasies upon which our ancient religions were founded.

When placed within a \[Root.GetSpeciesAdj\]-centered context, these texts make it clear that we were meant for greatness, guided by the strong hand of a religious leader. We are destined for godhood, but our past is littered with unfulfilled prophecies and sin born of ignorance. Redemption is ephemeral.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"completed_old_gods"*

## Options (4)

1. Suppress the findings.
2. We can monetize this.
3. But what can we learn from this?
4. We walk in the footsteps of the Divine!

## Option 1 of 4: Suppress the findings.

Button text key: `anomaly.168.a`

**Tooltip:** *Knowledge is power. Secret knowledge is secret power.* (key `anomaly.168.a.tooltip`)

### Effects

- End event chain: *"old_gods_chain"*
- **Gain monthly resources (scaled):**
  - Resource: Influence
  - `value = 12`
  - `min = 80`
  - `max = 175`

## Option 2 of 4: We can monetize this.

Button text key: `anomaly.168.b`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Energy Credits
  - `value = 18`
  - `min = 250`
  - `max = 5000`
- End event chain: *"old_gods_chain"*

## Option 3 of 4: But what can we learn from this?

Button text key: `anomaly.168.c`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- End event chain: *"old_gods_chain"*

## Option 4 of 4: We walk in the footsteps of the Divine!

Button text key: `anomaly.168.d`

### Effects

- **If the following is true:**
  - **Not:** Has **Fanatic Spiritualist** ethic
- **Then do:**
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 18`
    - `min = 250`
    - `max = 1500`
  - Shift Ethic: Spiritualist
  - ***Behind the scenes:***
    - **Repeat while:**
      - `count = 3`
      - **Weighted Random Owned Pop Group:**
        - **Where:**
          - Is the same species as The owner -> The species
          - Has Any Ethic: **yes**
          - **Not:** Has **Spiritualist** ethic
        - **Pop Group Transfer Ethic:**
          - $CURRENT$: This
          - ETHOS: Spiritualist
          - +100 Amount
- **Otherwise:**
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 24`
    - `min = 350`
    - `max = 2000`
- End event chain: *"old_gods_chain"*

## Triggered By (3)

Events that fire this event:

- [Old Gods: Shrine to the Benefactress](https://www.stnewhorizons.org/ai/events/anomaly.165.md) (`anomaly.165`) - via option 1 "Fascinating."
- [Old Gods: Shrine to the Undaunted](https://www.stnewhorizons.org/ai/events/anomaly.166.md) (`anomaly.166`) - via option 1 "Fascinating."
- [Old Gods: Shrine to the Percipient](https://www.stnewhorizons.org/ai/events/anomaly.167.md) (`anomaly.167`) - via option 1 "Fascinating."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Old Gods: Shrine to the Benefactress](https://www.stnewhorizons.org/ai/events/anomaly.165.md) (`anomaly.165`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Old Gods: Shrine to the Benefactress](https://www.stnewhorizons.org/ai/events/anomaly.165.md) (`anomaly.165`)
- depth 1: [Old Gods: Revelation](https://www.stnewhorizons.org/ai/events/anomaly.168.md) (`anomaly.168`) <- **this event**
- depth 2: [Old Gods: Shrine to the Undaunted](https://www.stnewhorizons.org/ai/events/anomaly.166.md) (`anomaly.166`)
- depth 2: [Old Gods: Shrine to the Percipient](https://www.stnewhorizons.org/ai/events/anomaly.167.md) (`anomaly.167`)

## Flags set by this event

`completed_old_gods`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
