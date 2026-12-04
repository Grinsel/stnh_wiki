# paragon_2.1005

- **Type:** Event
- **ID:** `paragon_2.1005`
- **Listed in:** [Events > paragon_2](https://www.stnewhorizons.org/ai/events/groups/paragon-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon_2&selectedEvent=paragon_2.1005](https://www.stnewhorizons.org/events.html?namespace=paragon_2&selectedEvent=paragon_2.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon_2` (faction: generic, category: misc, 5 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `paragon_events_2.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - **If the following is true:**
    - The fleet -> The leader exists
  - **Then do:**
    - **The fleet -> The leader:**
      - **If the following is true:**
        - Has trait **Hero** OR Has trait **Elite Admiral** OR Has trait **Legendary Admiral** OR Has trait **Order of Bat'leth** OR Has trait **Order of Kahless**
      - **Then do:**
        - **If the following is true:**
          - Has trait **Order of Bat'leth** OR Has trait **Order of Kahless**
        - **Then do:**
          - +1 Add Experience
        - **Otherwise:**
          - +3 Add Experience
      - **If the following is true:**
        - Has trait **Material Liberator** OR Has trait **Material Liberator II** OR Has trait **Corsair 3** OR Has trait **Order of Bat'leth** OR Has trait **Order of Kahless**
        - **ROOT -> FROM:**
          - Is Default Or Fallen: **yes**
      - **Then do:**
        - **If the following is true:**
          - Has trait **Material Liberator** OR Has trait **Order of Bat'leth** OR Has trait **Order of Kahless**
        - **Then do:**
          - **ROOT:**
            - Gain Energy Credits +6, Mult value:hells_heart_effect
        - **Otherwise:**
          - **ROOT:**
            - Gain Energy Credits +15, Mult value:hells_heart_effect
      - **If the following is true:**
        - **Has Trait Tier1or2or3:**
          - TRAIT: Crusader
        - **ROOT -> FROM:**
          - Is Default Or Fallen: **yes**
      - **Then do:**
        - **ROOT:**
          - **If the following is true:**
            - **Previous:**
              - Has trait **Crusader**
          - **Then do:**
            - Gain Unity +2
          - **Otherwise:**
            - Gain Unity +8
      - **If the following is true:**
        - Has trait **Shipbreaker** OR Has trait **Shipbreaker II** OR Has trait **Shipbreaker 3** OR Has trait **Order of Bat'leth** OR Has trait **Order of Kahless**
        - **ROOT -> FROM:**
          - Is Default Or Fallen: **yes**
      - **Then do:**
        - **If the following is true:**
          - Has trait **Shipbreaker**
        - **Then do:**
          - **ROOT:**
            - Gain Alloys +3, Mult value:hells_heart_effect
        - **Otherwise:**
          - **ROOT:**
            - Gain Alloys +8, Mult value:hells_heart_effect
      - **If the following is true:**
        - Has trait **Jury-Rigger** OR Has trait **Jury-Rigger II** OR Has trait **Juryrigger 3**
      - **Then do:**
        - **ROOT -> FROMFROM:**
          - **If the following is true:**
            - **Previous:**
              - Has trait **Jury-Rigger**
          - **Then do:**
            - +0.1 Repair Percentage
          - **Otherwise:**
            - +0.25 Repair Percentage

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
