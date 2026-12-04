# STH_klingon_houses.250

- **Type:** Event
- **ID:** `STH_klingon_houses.250`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.250](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.250)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Is at peace

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Is owned by Target "klingon empire"
    - Is the capital world
  - Remember this as target *"qunos_location_1"*
- **For every country:**
  - **Where:**
    - Country type is **Great House**
    - **Count Owned Leader:**
      - Count: at most 8
  - **Randomly choose one of:**
    - **50:**
    - **20:**
      - **Create a new leader:**
        - Class: Commander
        - Species: Event Target:KlingonSpecies
        - Name:
        - Skill:
    - **20:**
      - **Create a new leader:**
        - Class: Scientist
        - Species: Event Target:KlingonSpecies
        - Name:
        - Skill:
    - **10:**
      - **Create a new leader:**
        - Class: General
        - Species: Event Target:KlingonSpecies
        - Name:
        - Skill:
- **For every country:**
  - **Where:**
    - Country type is **Great House**
    - Used Naval Capacity Integer: at most 0.99
  - **Randomly choose one of:**
    - **95:**
    - **5:**
      - +0.0002 Create Fleet From Naval Cap
      - **The newly created fleet:**
        - Set Location: Event Target:Qunos Location 1

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
