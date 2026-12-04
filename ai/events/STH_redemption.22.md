# The Klingon Succession Crisis

- **Type:** Event
- **ID:** `STH_redemption.22`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.22](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** The Klingon Succession Crisis (text key `STH_redemption.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Praetor, Command Sela reporting in, our spies from the House of Duras have confirmed that the meeting between the Starfleet Captain and the Klingon Chancellor has taken place, we have the perfect opportunity to sabotage this meeting and sow confusion and tension within both parties, laying the way for our puppets in the House of Duras to take control of the Empire.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sela"* is set
  - Remember this as target *"sela"*

## Options (2)

1. What do you propose?
2. Do not fail us Sela.

## Option 1 of 2: What do you propose?

Button text key: `STH_redemption.22.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** An explosive response should do the trick.

## Option 2 of 2: Do not fail us Sela.

Button text key: `STH_redemption.22.b`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **For any country where:**
      - Is player-controlled
      - Country flag *"united_federation_of_planets"* is set
  - **Then do:**
    - **Target "united federation of planets":**
      - Trigger event [STH_redemption.24](https://www.stnewhorizons.org/ai/events/STH_redemption.24.md) after 1 days
  - **Otherwise:**
    - **Target "klingon empire":**
      - Trigger event [STH_redemption.25](https://www.stnewhorizons.org/ai/events/STH_redemption.25.md) after 1 days

### Triggers events

- [Explosion Rocks the Chamber!](https://www.stnewhorizons.org/ai/events/STH_redemption.24.md) (`STH_redemption.24`)
- [Investigate the Bombing](https://www.stnewhorizons.org/ai/events/STH_redemption.25.md) (`STH_redemption.25`)

## Triggered By (2)

Events that fire this event:

- [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.20.md) (`STH_redemption.20`) - via option 5 "We must think on this decision."
- [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.21.md) (`STH_redemption.21`) - via option 5 "We must think on this decision."

## Triggers (2)

Events this event fires:

- [Explosion Rocks the Chamber!](https://www.stnewhorizons.org/ai/events/STH_redemption.24.md) (`STH_redemption.24`) - from option 2
- [Investigate the Bombing](https://www.stnewhorizons.org/ai/events/STH_redemption.25.md) (`STH_redemption.25`) - from option 2

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [Explosion Rocks the Chamber!](https://www.stnewhorizons.org/ai/events/STH_redemption.24.md) (`STH_redemption.24`)
- depth 3: [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.22.md) (`STH_redemption.22`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
