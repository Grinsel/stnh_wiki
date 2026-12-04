# \[Root.Capital.GetName\] Will Rise Again

- **Type:** Event
- **ID:** `STH_cardassian_story.502`
- **Listed in:** [Events > STH_cardassian_story](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.502](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.502)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_story` (faction: cardassian, category: story, 21 events)
- **Title:** \[Root.Capital.GetName\] Will Rise Again (text key `STH_cardassian_story.502.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassiaDominion2` ([image](https://www.stnewhorizons.org/pictures/cardassiaDominion2.webp))
- **Source file:** `STH_cardassian_story_events.txt`

## Description

The \[From.GetName\] has proven willing to accept our terms for joining as a semi-autonomous member. Chief among those demands territorial rights over our neighbours, in particular the \[FromFrom.GetName\].

All that remains now is to sign the treaty and convince the \[Root.GetSpeciesName\] public - by force of arms if not argument - that this is a necessary step for \[Root.Capital.GetName\].

## Trigger Conditions

The event can only fire if:

- The source exists
- **Not:** Global flag *"dominion_war_complete"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
    - Is AI-controlled
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"maquisRebelsDMZ"* is set
  - **Then do:**
    - Trigger event [STH_cardassian_story.520](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.520.md) after 50 days

## Options (2)

1. Sign the treaty.
2. Abandon the negotiations.

## Option 1 of 2: Sign the treaty.

Button text key: `STH_cardassian_story.502.a`

## Option 2 of 2: Abandon the negotiations.

Button text key: `STH_cardassian_story.502.b`

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - **Set Subject Of:**
    - Who: Event Target:The Dominion
    - Preset: Preset Dominion Member Human
- **Otherwise:**
  - **Set Subject Of:**
    - Who: Event Target:The Dominion
    - Preset: Dominion Member World
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - Is not an Assimilator
      - **None of these:**
        - Is the same as The root scope
        - Is the same as The source
    - Trigger event [STH_cardassian_story.503](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.503.md)
  - **The source:**
    - Trigger event [STH_cardassian_story.504](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.504.md)
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_cardassian_story.510](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.510.md) after 100 days (random delay up to 30 days)
      - **Modifier:**
        - `factor = 100`
        - Global flag *"galactic_war_YES"* is set
      - **Modifier:**
        - `factor = 10000`
        - Global flag *"STH_canon_mode_on"* is set
    - **30:**

## Triggered By (2)

Events that fire this event:

- [\[From.GetName\] Interests](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.501.md) (`STH_cardassian_story.501`) - via option 1 "Embrace the \[From.GetName\]."
- [Contact from The Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.225.md) (`STH_dominion_story.225`) - via option 1 "Invite further discussion."

## Triggers (4)

Events this event fires:

- [\[From.GetName\] joins the Dominion!](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.503.md) (`STH_cardassian_story.503`) - from the event's own effects (not a specific option)
- [\[From.GetName\] Interests](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.504.md) (`STH_cardassian_story.504`) - from the event's own effects (not a specific option)
- [The time for revenge](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.510.md) (`STH_cardassian_story.510`) - from the event's own effects (not a specific option)
- [`STH_cardassian_story.520`](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.520.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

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
- depth 16: [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.502.md) (`STH_cardassian_story.502`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
