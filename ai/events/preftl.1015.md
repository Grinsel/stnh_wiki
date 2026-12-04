# preftl.1015

- **Type:** Event
- **ID:** `preftl.1015`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1015](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1015)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Has First Contact Dlc: **yes**
- Country flag *"early_space_age"* is set
- Is not a Hive Mind

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The capital planet:**
  - **Create a new country:**
    - Name: NAME Robot Uprising
    - Type: Faction
    - **Effect:**
      - Set country flag *"pre_ftl_robot_uprising"*
      - Establish Communications No Message: Root
      - **If the following is true:**
        - The previous scope -> Observation Outpost Owner exists
      - **Then do:**
        - Establish Communications No Message: Prev.Observation Outpost Owner
  - **Randomly choose one of:**
    - **20:**
      - Set variable *"num_robot_uprising_armies"* = 1
    - **20:**
      - Set variable *"num_robot_uprising_armies"* = 2
    - **20:**
      - Set variable *"num_robot_uprising_armies"* = 3
    - **20:**
      - Set variable *"num_robot_uprising_armies"* = 4
    - **20:**
      - Set variable *"num_robot_uprising_armies"* = 5
  - **Repeat while:**
    - Count: Num Robot Uprising Armies
    - **Create a new army:**
      - Name: NAME Robot Army
      - Owner: Last Created Country
      - Type: Robot Uprising Army
  - Clear Variable: Num Robot Uprising Armies
  - **If the following is true:**
    - observation_outpost_owner exists
  - **Then do:**
    - **Observation Outpost Owner:**
      - Trigger event [preftl.1020](https://www.stnewhorizons.org/ai/events/preftl.1020.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- *We cannot reveal ourselves until these events conclude.*
- *We cannot dismantle our Observation Post until these events conclude.*

## Triggered By (1)

Events that fire this event:

- [`preftl.1010`](https://www.stnewhorizons.org/ai/events/preftl.1010.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Robotic Uprising](https://www.stnewhorizons.org/ai/events/preftl.1020.md) (`preftl.1020`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`preftl.1010`](https://www.stnewhorizons.org/ai/events/preftl.1010.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.1010`](https://www.stnewhorizons.org/ai/events/preftl.1010.md)
- depth 1: [`preftl.1015`](https://www.stnewhorizons.org/ai/events/preftl.1015.md) <- **this event**
- depth 2: [Robotic Uprising](https://www.stnewhorizons.org/ai/events/preftl.1020.md) (`preftl.1020`)

## Flags set by this event

`pre_ftl_robot_uprising`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
