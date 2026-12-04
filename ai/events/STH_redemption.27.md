# Evidence Found

- **Type:** Event
- **ID:** `STH_redemption.27`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.27](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Evidence Found (text key `STH_redemption.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Our investigation has been completed and we have made a startling discovery, it appears the substance used in the bomb carries a unique signature which has been known to have been used by Romulan agents and appears to have been carried in the meeting by a member of the Duras household guard.

What makes this even more interesting is that we were able to go through our records and find similar readings also present at the site of the Khitomer Massacre.

This implies a connection between Duras, the Romulans and the events at Khitomer all those years ago.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"redemption_investigation_leader"* is set
  - Remember this as target *"redemption_investigation_leader"*

## Options (2)

1. Explain what you mean?
2. Present the evidence.

## Option 1 of 2: Explain what you mean?

Button text key: `STH_redemption.27.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The evidence is quite clear, it seems Duras was complicit in planting this bomb, with help from the Romulans. Further, we now have a link between these parties and the attack on the Klingon colony at Khitomer.

## Option 2 of 2: Present the evidence.

Button text key: `STH_redemption.27.b`

### Effects

- Trigger event [STH_redemption.28](https://www.stnewhorizons.org/ai/events/STH_redemption.28.md) after 2 days

### Triggers events

- [Evidence against Duras](https://www.stnewhorizons.org/ai/events/STH_redemption.28.md) (`STH_redemption.28`)

## Triggers (1)

Events this event fires:

- [Evidence against Duras](https://www.stnewhorizons.org/ai/events/STH_redemption.28.md) (`STH_redemption.28`) - from option 2

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [Duras finds K'Ehleyr alone](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) (`STH_redemption.29`)
- depth 3: [Evidence against Duras](https://www.stnewhorizons.org/ai/events/STH_redemption.28.md) (`STH_redemption.28`)
- depth 4: [Evidence Found](https://www.stnewhorizons.org/ai/events/STH_redemption.27.md) (`STH_redemption.27`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
