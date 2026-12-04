# paragon.402

- **Type:** Event
- **ID:** `paragon.402`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.402](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.402)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `paragon_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has adopted tradition **Amongst Peers**
- **Then do:**
  - **For every owned leader:**
    - **Where:**
      - Is Councilor: **yes**
    - Add Experience: Value:Tr Statecraft Amongst Peers Reward
  - **Create Message:**
    - Type: TRADITION EFFECT
    - Localization: The Amongst Peers Tradition activated
    - `days = 5`
    - Custom Message Text: All Councilors gain $@statecraft_amongst_peers_exp_reward|G0$ Experience per Skill Level
    - Custom Toast Icon: GFX Topbar Leaders Button

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_agenda_finished`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
