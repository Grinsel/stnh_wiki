# Explosion Rocks the Chamber!

- **Type:** Event
- **ID:** `STH_redemption.24`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.24](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Explosion Rocks the Chamber! (text key `STH_redemption.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_redemption2` ([image](https://www.stnewhorizons.org/pictures/redemption2.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

As the meeting comes to an end, the deafening sound of an explosion rings out across the meeting room. Security Officers from Starfleet and KDF dive to protect their leaders and sirens bellow while the emergency lights flicker hopelessly.

It is clear that some force does not want this meeting to have taken place.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Kdf Conference Location
  - Remember this as target *"conference_location"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_redemption.34](https://www.stnewhorizons.org/ai/events/STH_redemption.34.md) after 1 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_redemption.35](https://www.stnewhorizons.org/ai/events/STH_redemption.35.md) after 1 days

## Options (2)

1. We must investigate this attack.
2. Ignore the attack.

## Option 1 of 2: We must investigate this attack.

Button text key: `STH_redemption.24.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 150
- Has Unity: Amount: at least 50

### Effects

- Gain Influence -150, Unity -50
- Trigger event [STH_redemption.25](https://www.stnewhorizons.org/ai/events/STH_redemption.25.md) after 1 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Klingon Civil War.
  - Set Situation Locked: **yes**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"federation_redemption_1_fleet"* is set
  - Set Event Locked: **no**

### Triggers events

- [Investigate the Bombing](https://www.stnewhorizons.org/ai/events/STH_redemption.25.md) (`STH_redemption.25`)

## Option 2 of 2: Ignore the attack.

Button text key: `STH_redemption.24.b`

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"federation_redemption_1_fleet"* is set
  - Set Event Locked: **no**
- Trigger event [STH_redemption.37](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) after 2 days

### Triggers events

- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)

## Triggered By (1)

Events that fire this event:

- [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.22.md) (`STH_redemption.22`) - via option 2 "Do not fail us Sela."

## Triggers (4)

Events this event fires:

- [Investigate the Bombing](https://www.stnewhorizons.org/ai/events/STH_redemption.25.md) (`STH_redemption.25`) - from option 1
- [Bomb Explodes](https://www.stnewhorizons.org/ai/events/STH_redemption.34.md) (`STH_redemption.34`) - from the event's own effects (not a specific option)
- [Bomb Explodes at UFP-Klingon Conference](https://www.stnewhorizons.org/ai/events/STH_redemption.35.md) (`STH_redemption.35`) - from the event's own effects (not a specific option)
- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`) - from option 2

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [Explosion Rocks the Chamber!](https://www.stnewhorizons.org/ai/events/STH_redemption.24.md) (`STH_redemption.24`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
