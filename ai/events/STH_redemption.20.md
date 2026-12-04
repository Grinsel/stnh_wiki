# The Klingon Succession Crisis

- **Type:** Event
- **ID:** `STH_redemption.20`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.20](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** The Klingon Succession Crisis (text key `STH_redemption.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Greetings \[federation_redemption_1_leader.GetName\] you bring great honor to yourself in joining us here today and I offer you my thanks.

The great Klingon Empire stands on a D'k tahg edge... my time remaining is limited, forces cough have been working against me from the shadows and I cannot let these agents rule the Empire when I am gone.

There are two leading candidates to replace me, both have strong support... cough Gowron commands the loyalty of those who wish to see the status quo remain, whilst Duras has the support of the ambitious forces within the Empire cough I know you cannot directly interfere, but you can help me put the right person in the Chancellor's seat, help me find out who has killed me.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"kmpecLeader"* is set
    - Remember this as target *"klingon_leader"*
    - Set leader flag *"redemption_dying_leader"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"federation_redemption_1_leader"* is set
  - Remember this as target *"federation_redemption_1_leader"*

## Options (5)

1. What has happened to you?
2. Why us?
3. Who is Gowron?
4. Who is Duras?
5. We must think on this decision.

## Option 1 of 5: What has happened to you?

Button text key: `STH_redemption.20.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Bloodwine has long been my weakness and I would assume I am now paying the price for this love. How else would Veridium Six make its way into my bloodstream? How very Romulan of someone...

## Option 2 of 5: Why us?

Button text key: `STH_redemption.20.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** I need a neutral party who I can trust, and I trust very few people within the Empire now.

## Option 3 of 5: Who is Gowron?

Button text key: `STH_redemption.20.c`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Gowron, son of M'Rel, is ambitious, greedy, and has long-eyed power, but he respect our alliance and has no desire for war. There is honour in the house of Gowron.

## Option 4 of 5: Who is Duras?

Button text key: `STH_redemption.20.d`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Duras comes from a ancient and noble House, he carries the loyalty of many of the elite families. He would do anything to claim power and would see the empire go to war to achieve those personal goals.

## Option 5 of 5: We must think on this decision.

Button text key: `STH_redemption.20.e`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_redemption.22](https://www.stnewhorizons.org/ai/events/STH_redemption.22.md)

### Triggers events

- [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.22.md) (`STH_redemption.22`)

## Triggers (1)

Events this event fires:

- [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.22.md) (`STH_redemption.22`) - from option 5

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [Explosion Rocks the Chamber!](https://www.stnewhorizons.org/ai/events/STH_redemption.24.md) (`STH_redemption.24`)
- depth 3: [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.22.md) (`STH_redemption.22`)
- depth 4: [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.20.md) (`STH_redemption.20`) <- **this event**

## Flags set by this event

`redemption_dying_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
