# sth_start.34

- **Type:** Event
- **ID:** `sth_start.34`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.34](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.34)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.34 - Armies Set"*
- **Depending on:**
  - Trigger: Has Authority
  - **Machine Intelligence:**
    - **For every owned planet:**
      - **Repeat while:**
        - `count = 6`
        - **Create a new army:**
          - Owner: This.Owner
          - Type: Drone Grid
          - Species: Owner Species
  - **Cybernetic Hive Mind:**
    - **For every owned planet:**
      - **Repeat while:**
        - `count = 6`
        - **Create a new army:**
          - Owner: This.Owner
          - Type: Borg Drones
          - Species: Owner Species
      - **Repeat while:**
        - `count = 1`
        - **Create a new army:**
          - Owner: This.Owner
          - Type: Drone Army
          - Species: Owner Species
  - **Psionic Consensus:**
    - **For every owned planet:**
      - **Repeat while:**
        - `count = 6`
        - **Create a new army:**
          - Owner: This.Owner
          - Type: Undine Defender
          - Species: Owner Species
      - **Repeat while:**
        - `count = 1`
        - **Create a new army:**
          - Owner: This.Owner
          - Type: Undine Infiltration Unit
          - Species: Owner Species
  - **Fail text:**
    - **For every owned planet:**
      - **Repeat while:**
        - `count = 6`
        - **Create a new army:**
          - Owner: This.Owner
          - Type: Defense Army
          - Species: Owner Species

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
