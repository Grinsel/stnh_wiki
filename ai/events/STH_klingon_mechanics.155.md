# STH_klingon_mechanics.155

- **Type:** Event
- **ID:** `STH_klingon_mechanics.155`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.155](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.155)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- The star system exists
- **The star system:**
  - Star flag *"houseOwned"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - Remember this as target *"starbaseSystem"*
  - Remove star flag *"houseOwned"*
- **The source:**
  - **If the following is true:**
    - Has valid civic: **Great Houses**
  - **Then do:**
    - **Every Pop Faction:**
      - **Where:**
        - **Target "starbaseSystem":**
          - Star flag *"houseOwner:@Prev"* is set
      - **Set Timed Pop Faction Flag:**
        - Flag: LostSystem
        - `days = 720`
      - **Target "starbaseSystem":**
        - Remove star flag *"houseOwner:@Prev"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_starbase_transfer`

## Flags set by this event

`lostSystem`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
