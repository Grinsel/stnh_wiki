# Investigate the Bombing

- **Type:** Event
- **ID:** `STH_redemption.25`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.25](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Investigate the Bombing (text key `STH_redemption.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Captain, this is K'Ehleyr the Federation Ambassador to the Klingon Empire, the Federation Council has tasked me with aiding you in this investigation into this attack given my knowledge of the current state of Klingon affairs.

I need not warn you that the Empire stands on the edge of a civil war that could drag in powers from across the quadrant, I have my suspicions on who is responsible here, but we cannot act without evidence and a wrong move could easily turn the average Klingon warrior against us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"kehleyr"* is set
  - Remember this as target *"kehleyr"*
- **If the following is true:**
  - **Any Galaxy Planet:**
    - Has Carrier Flag: Kdf Conference Location
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Kdf Conference Location
    - Remember this as target *"conference_location"*
- **Otherwise:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
    - Remember this as target *"conference_location"*

## Options (2)

1. Off the record... what do you think?
2. Investigate the Bombing.

## Option 1 of 2: Off the record... what do you think?

Button text key: `STH_redemption.25.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** I believe that Duras has been working with the Romulan Star Empire for many months now, tell me this does not smell like a Romulan plot to you?

## Option 2 of 2: Investigate the Bombing.

Button text key: `STH_redemption.25.b`

### Effects

- **Enable special project:**
  - Name: Investigate the Bombing
  - Location: Event Target:Conference Location
- **Target "klingon empire":**
  - Trigger event [STH_redemption.36](https://www.stnewhorizons.org/ai/events/STH_redemption.36.md) after 1 days

### Triggers events

- [Duras Dead](https://www.stnewhorizons.org/ai/events/STH_redemption.36.md) (`STH_redemption.36`)

## Triggered By (2)

Events that fire this event:

- [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.22.md) (`STH_redemption.22`) - via option 2 "Do not fail us Sela."
- [Explosion Rocks the Chamber!](https://www.stnewhorizons.org/ai/events/STH_redemption.24.md) (`STH_redemption.24`) - via option 1 "We must investigate this attack."

## Triggers (1)

Events this event fires:

- [Duras Dead](https://www.stnewhorizons.org/ai/events/STH_redemption.36.md) (`STH_redemption.36`) - from option 2

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [Explosion Rocks the Chamber!](https://www.stnewhorizons.org/ai/events/STH_redemption.24.md) (`STH_redemption.24`)
- depth 3: [Investigate the Bombing](https://www.stnewhorizons.org/ai/events/STH_redemption.25.md) (`STH_redemption.25`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
