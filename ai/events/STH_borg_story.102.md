# STH_borg_story.102

- **Type:** Event
- **ID:** `STH_borg_story.102`
- **Listed in:** [Events > STH_borg_story](groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.102](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"first_contact_ship_victory_1"* is set OR Country flag *"first_contact_ship_victory_2"* is set
- **Then do:**
  - **If the following is true:**
    - Country flag *"first_contact_phoneix_warp"* is set
  - **Then do:**
    - Trigger event [STH_borg_story.103](STH_borg_story.103.md) after 1 days
  - **If the following is true:**
    - Country flag *"first_contact_phoneix_no_warp"* is set OR Country flag *"first_contact_phoneix_warp_2"* is set
  - **Then do:**
    - Trigger event [STH_borg_story.104](STH_borg_story.104.md) after 1 days
  - **If the following is true:**
    - Country flag *"first_contact_phoneix_destroyed"* is set
  - **Then do:**
    - Trigger event [STH_borg_story.105](STH_borg_story.105.md) after 1 days
- **If the following is true:**
  - Country flag *"first_contact_ship_defeat_1"* is set
- **Then do:**
  - **If the following is true:**
    - Country flag *"first_contact_phoneix_warp"* is set
  - **Then do:**
    - Trigger event [STH_borg_story.106](STH_borg_story.106.md) after 1 days
  - **If the following is true:**
    - Country flag *"first_contact_phoneix_no_warp"* is set
  - **Then do:**
    - Trigger event [STH_borg_story.107](STH_borg_story.107.md) after 1 days
  - **If the following is true:**
    - Country flag *"first_contact_phoneix_destroyed"* is set
  - **Then do:**
    - Trigger event [STH_borg_story.108](STH_borg_story.108.md) after 1 days
- **If the following is true:**
  - Country flag *"first_contact_ship_defeat_2"* is set
- **Then do:**
  - **If the following is true:**
    - Country flag *"first_contact_phoneix_warp"* is set
  - **Then do:**
    - Trigger event [STH_borg_story.109](STH_borg_story.109.md) after 1 days
  - **If the following is true:**
    - Country flag *"first_contact_phoneix_no_warp"* is set
  - **Then do:**
    - Trigger event [STH_borg_story.109](STH_borg_story.109.md) after 1 days
  - **If the following is true:**
    - Country flag *"first_contact_phoneix_destroyed"* is set
  - **Then do:**
    - Trigger event [STH_borg_story.109](STH_borg_story.109.md) after 1 days

## Triggered By (5)

Events that fire this event:

- [This far, no further!](STH_borg_story.95.md) (`STH_borg_story.95`) - via option 1 "Abandon the Ship."
- [Her reign is over](STH_borg_story.98.md) (`STH_borg_story.98`) - via option 1 "The Borg have been defeated."
- [Captain and Borg Queen Dead](STH_borg_story.99.md) (`STH_borg_story.99`) - via option 1 "A noble sacrifice."
- [Resistance is Futile](STH_borg_story.100.md) (`STH_borg_story.100`) - via option 1 "The Captain is assimilated."
- [A noble sacrifice.](STH_borg_story.101.md) (`STH_borg_story.101`) - via option 1 "The ship is destroyed."

## Triggers (7)

Events this event fires:

- [First Contact](STH_borg_story.103.md) (`STH_borg_story.103`) - from the event's own effects (not a specific option)
- [First Contact](STH_borg_story.104.md) (`STH_borg_story.104`) - from the event's own effects (not a specific option)
- [First Contact](STH_borg_story.105.md) (`STH_borg_story.105`) - from the event's own effects (not a specific option)
- [First Contact Failed](STH_borg_story.106.md) (`STH_borg_story.106`) - from the event's own effects (not a specific option)
- [First Contact Failed](STH_borg_story.107.md) (`STH_borg_story.107`) - from the event's own effects (not a specific option)
- [A new history](STH_borg_story.108.md) (`STH_borg_story.108`) - from the event's own effects (not a specific option)
- [A new first contact](STH_borg_story.109.md) (`STH_borg_story.109`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](STH_borg_story.102.md) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
