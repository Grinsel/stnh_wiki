# STH_cardassian_story.0

- **Type:** Event
- **ID:** `STH_cardassian_story.0`
- **Listed in:** [Events > STH_cardassian_story](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.0](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_story` (faction: cardassian, category: story, 21 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_cardassian_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"stnh_no_events_mode"* is set
- Country flag *"cardassian_union"* is set
- Global flag *"bajoran_wormhole_discovered"* is set
- Is independent
- Recently Lost War: OR Country flag *"klingon_cardassian_war_defeat"* is set OR Country flag *"cardassian_federation_border_war_start"* is set
- Has communications with Target "the dominion"
- Target "the dominion" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
    - Is a normal country
  - Remember this as target *"cardassian_country"*
  - **If the following is true:**
    - **Any one of:**
      - Country flag *"klingon_cardassian_war_defeat"* is set
      - Used Naval Capacity Integer: at most 0.45
      - Recently Lost War: **yes**
      - **For any neighboring country where:**
        - Relative power: \[{"who":"THIS"},{"category":"fleet"},{"value":{"\>=":"superior"}}\]
    - **Not:** Country flag *"dominionChoice"* is set
    - Target "the dominion" exists
    - Has communications with Target "the dominion"
  - **Then do:**
    - **Randomly choose one of:**
      - **10:**
        - Trigger event [STH_cardassian_story.500](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.500.md) after 80 days (random delay up to 36 days)
        - Set country flag *"dominionChoice"*
      - **10:**
        - Set country flag *"dominionChoice"* (800 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (2)

Events that fire this event:

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.52.md) (`STH_galactic_war.52`) - via option 3 "Turn over the leaders in question."
- [Changeling uncovered in our ranks!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.67.md) (`STH_galactic_war.67`) - via option 1 "Execute it and end the war."

## Triggers (1)

Events this event fires:

- [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.500.md) (`STH_cardassian_story.500`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 19.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`)
- depth 11: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`)
- depth 12: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)
- depth 13: [Jem'Hadar Ambushed Defeated](https://www.stnewhorizons.org/ai/events/STH_dominion_story.244.md) (`STH_dominion_story.244`)
- depth 14: [Contact from the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_dominion_story.224.md) (`STH_dominion_story.224`)
- depth 15: [Contact from The Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.225.md) (`STH_dominion_story.225`)
- depth 16: [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.502.md) (`STH_cardassian_story.502`)
- depth 17: [\[From.GetName\] Interests](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.501.md) (`STH_cardassian_story.501`)
- depth 18: [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.500.md) (`STH_cardassian_story.500`)
- depth 19: [`STH_cardassian_story.0`](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.0.md) <- **this event**

## Flags set by this event

`dominionChoice`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
