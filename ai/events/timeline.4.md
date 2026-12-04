# timeline.4

- **Type:** Event
- **ID:** `timeline.4`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.4](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `timeline` (faction: generic, category: misc, 64 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `timeline_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- **The source's source:**
  - **Any Attacker:**
    - Is the same as The root scope
    - Is the war leader

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - **Random Defender:**
    - Remember this as target *"this_country_defender"*
  - **Random Attacker:**
    - **Where:**
      - Is the same as The root scope
      - Is the war leader
    - Remember this as target *"this_country_attacker"*
    - **If the following is true:**
      - **Not:** Country flag *"first_war_declared"* is set
    - **Then do:**
      - Set country flag *"first_war_declared"*
      - **Add Timeline Event:**
        - Type: Timeline Milestone
        - Override Id: Timeline First War Declared
        - Override Tooltip: First War Declared Milestone \[EVENT_TARGET_0.GetName\] first declared war on \[EVENT_TARGET_1.GetName\] on \[GetDate\]
        - **Override Types:**
          - country
          - country
        - **Override Text:**
          - text:TIMELINE_FIRST_WAR_DECLARED
        - **Override Texture:**
          - background:GFX_evt_burning_city
        - **Targets:**
          - event_target:this_country_attacker
          - event_target:this_country_defender
    - **Otherwise:**
      - **Add Timeline Event:**
        - Type: Timeline Empire
        - Override Id: Timeline War Declared Attacker
        - Override Tooltip: War Declared Empire Event \[EVENT_TARGET_0.GetName\] declared war on \[EVENT_TARGET_1.GetName\] on \[GetDate\]
        - **Override Types:**
          - country
          - country
        - **Override Text:**
          - text:TIMELINE_WAR_DECLARED
        - **Override Texture:**
          - background:GFX_evt_small_space_battle
        - **Targets:**
          - event_target:this_country_attacker
          - event_target:this_country_defender
  - **Target "this country defender":**
    - **Add Timeline Event:**
      - Type: Timeline Empire
      - Override Id: Timeline War Declared Defender
      - Override Tooltip: War Declared Empire Event \[EVENT_TARGET_0.GetName\] declared war on \[EVENT_TARGET_1.GetName\] on \[GetDate\]
      - **Override Types:**
        - country
        - country
      - **Override Text:**
        - text:TIMELINE_WAR_DECLARED
      - **Override Texture:**
        - background:GFX_evt_small_space_battle
      - **Targets:**
        - event_target:this_country_attacker
        - event_target:this_country_defender

## Flags set by this event

`first_war_declared`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
