# \[FromFrom.GetName\] destroyed defending the Klingons

- **Type:** Event
- **ID:** `STH_klingon_story.3010`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3010](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** \[FromFrom.GetName\] destroyed defending the Klingons (text key `STH_klingon_story.3010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

The destruction of \[FromFrom.GetName\] will be felt across the Federation, the ship and crew gave their lives defending civilians, holding out long enough for the Klingons to send reinforcements to take out the warbirds.

Their sacrifice will live on in history as upholding some of the truest values of Starfleet. \[sacrificed_leader.GetName\] will live on as a hero.

## Trigger Conditions

The event can only fire if:

- Global flag *"narendra_3_ongoing"* is set
- Country flag *"united_federation_of_planets"* is set
- **FromFrom:**
  - Ship flag *"narendra_rescue_ship"* is set
- **From:**
  - Country flag *"romulan_narendra_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFrom:**
  - **Fleet:**
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - Remember this globally as target *"sacrificed_leader"*
        - **Kill leader:**
          - Show Notification: **yes**

## Options (1)

1. They gave their lives to save others.

## Option 1 of 1: They gave their lives to save others.

Button text key: `STH_klingon_story.3010.a`

### Effects

- **Add Trust:**
  - `amount = 150`
  - Who: Event Target:Klingon Empire
- Remove global flag *"narendra_3_ongoing"*
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Trigger event [STH_klingon_story.3012](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3012.md) after 2 days
  - **From:**
    - Destroy country: yes
  - **Target "romulan star empire":**
    - Trigger event [STH_klingon_story.3011](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3011.md) after 2 days

### Triggers events

- [Starfleet Intervenes](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3011.md) (`STH_klingon_story.3011`)
- [Colony Saved](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3012.md) (`STH_klingon_story.3012`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_victim`

## Triggers (2)

Events this event fires:

- [Starfleet Intervenes](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3011.md) (`STH_klingon_story.3011`) - from option 1
- [Colony Saved](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3012.md) (`STH_klingon_story.3012`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_klingon_story.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md)
- depth 5: [Celebration of a Local Hero](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3001.md) (`STH_klingon_story.3001`)
- depth 6: [Disrespect from the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) (`STH_klingon_story.3002`)
- depth 7: [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3004.md) (`STH_klingon_story.3004`)
- depth 8: [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3005.md) (`STH_klingon_story.3005`)
- depth 9: [Klingons Call for Help](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3006.md) (`STH_klingon_story.3006`)
- depth 10: [\[This.GetName\] ready to aid the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3008.md) (`STH_klingon_story.3008`)
- depth 11: [Battle of \[narendra_destination.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3009.md) (`STH_klingon_story.3009`)
- depth 12: [Starfleet Intervenes](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3011.md) (`STH_klingon_story.3011`)
- depth 13: [\[FromFrom.GetName\] destroyed defending the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3010.md) (`STH_klingon_story.3010`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
