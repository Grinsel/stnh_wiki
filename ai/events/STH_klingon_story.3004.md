# \[narendra_planet.GetName\] is under attack!

- **Type:** Event
- **ID:** `STH_klingon_story.3004`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3004](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** \[narendra_planet.GetName\] is under attack! (text key `STH_klingon_story.3004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_battle_of_narendra_1` ([image](https://www.stnewhorizons.org/pictures/battle_of_narendra_1.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Our defenses on \[narendra_planet.GetName\] are reporting they have been overwhelmed by a sneak attack by unknown forces. The initial wave of the attack has destroyed our defenses, leaving the civilians vulnerable to a further attack.

We must call for aid.

## Options (1)

1. We are under attack!

## Option 1 of 1: We are under attack!

Button text key: `STH_klingon_story.3004.a`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Narendra Planet
  - +85 Add Planet Devastation
  - **The star system:**
    - **Starbase:**
      - **The fleet:**
        - Destroy Fleet: This
    - **Every Fleet In System:**
      - **Where:**
        - Ship class is **Military Ship**
      - **Every Owned Ship:**
        - +0.95 Reduce Hp Percent
- Trigger event [STH_klingon_story.3005](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3005.md) after 1 days

### Triggers events

- [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3005.md) (`STH_klingon_story.3005`)

## Triggered By (1)

Events that fire this event:

- [Disrespect from the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) (`STH_klingon_story.3002`) - via option 1 "Destroy the Colony."

## Triggers (1)

Events this event fires:

- [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3005.md) (`STH_klingon_story.3005`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_klingon_story.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md)
- depth 5: [Celebration of a Local Hero](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3001.md) (`STH_klingon_story.3001`)
- depth 6: [Disrespect from the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) (`STH_klingon_story.3002`)
- depth 7: [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3004.md) (`STH_klingon_story.3004`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
