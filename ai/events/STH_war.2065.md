# STH_war.2065

- **Type:** Event
- **ID:** `STH_war.2065`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2065](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2065)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
- **Any one of:**
  - **For any war where:**
    - **None of the following:**
      - **Any War Participant:**
        - Is player-controlled
    - **Any one of:**
      - Attacker War Exhaustion: more than 0.99
      - Defender War Exhaustion: more than 0.99
  - **For any war where:**
    - **None of the following:**
      - **Any War Participant:**
        - Is player-controlled
    - **Any War Participant:**
      - Country flag *"the_borg_collective"* is set
    - **Any War Participant:**
      - Country flag *"unimatrix_zero"* is set OR Country type is **Unimatrix Zero**
    - **Any one of:**
      - **Any War Participant:**
        - Country flag *"the_borg_collective"* is set
        - **None of the following:**
          - **For any owned planet where:**
            - Is a colony
      - **Any War Participant:**
        - Country flag *"unimatrix_zero"* is set OR Country type is **Unimatrix Zero**
        - **None of the following:**
          - **For any owned planet where:**
            - Is a colony

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random War:**
  - **Where:**
    - **None of the following:**
      - **Any War Participant:**
        - Is player-controlled
    - **Any one of:**
      - **Any one of:**
        - Attacker War Exhaustion: more than 0.99
        - Defender War Exhaustion: more than 0.99
      - **All of:**
        - **Any War Participant:**
          - Country flag *"the_borg_collective"* is set
        - **Any War Participant:**
          - Country flag *"unimatrix_zero"* is set OR Country type is **Unimatrix Zero**
        - **Any one of:**
          - **Any War Participant:**
            - Country flag *"the_borg_collective"* is set
            - **None of the following:**
              - **For any owned planet where:**
                - Is a colony
          - **Any War Participant:**
            - Country flag *"unimatrix_zero"* is set OR Country type is **Unimatrix Zero**
            - **None of the following:**
              - **For any owned planet where:**
                - Is a colony
  - Set War Flag: Stale War Warning
  - *Log: "\[This.GetName\] - stale AI war warning set"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
