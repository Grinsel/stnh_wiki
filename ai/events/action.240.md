# action.240

- **Type:** Event
- **ID:** `action.240`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.240](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.240)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country type is **Fail text**
- **Then do:**
  - **For every country:**
    - **Where:**
      - **None of these:**
        - Is the same as The root scope
        - Has communications with The root scope
        - Country flag *"suppress_first_contact_comms"* is set
      - **The root scope:**
        - Has Established Contact: Prev
        - **None of these:**
          - Has Active First Contact With: Prev
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: Has Logged First Contact Error
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: Just Encountered
        - **If the following is true:**
          - **The previous scope:**
            - Is Amoeba Country Type: **yes**
        - **Then do:**
          - **None of the following:**
            - **Any Active First Contact:**
              - **Contact Country:**
                - Is Amoeba Country Type: **yes**
        - **Otherwise, if:**
          - **The previous scope:**
            - Is Tiyanki Country Type: **yes**
        - **Then do:**
          - **None of the following:**
            - **Any Active First Contact:**
              - **Contact Country:**
                - Is Tiyanki Country Type: **yes**
        - **Otherwise, if:**
          - **The previous scope:**
            - Is Crystal Country Type: **yes**
        - **Then do:**
          - **None of the following:**
            - **Any Active First Contact:**
              - **Contact Country:**
                - Is Crystal Country Type: **yes**
        - **Otherwise, if:**
          - **The previous scope:**
            - Is Drone Country Type: **yes**
        - **Then do:**
          - **None of the following:**
            - **Any Active First Contact:**
              - **Contact Country:**
                - Is Drone Country Type: **yes**
        - **Otherwise, if:**
          - **The previous scope:**
            - Country type is **Cloud**
        - **Then do:**
          - **None of the following:**
            - **Any Active First Contact:**
              - **Contact Country:**
                - Country type is **Cloud**
        - **Otherwise, if:**
          - **The previous scope:**
            - Country type is **Caravaneer Fleet** OR Country type is **Caravaneer Home**
        - **Then do:**
          - **None of the following:**
            - **Any Active First Contact:**
              - **Contact Country:**
                - Country type is **Caravaneer Fleet** OR Country type is **Caravaneer Home**
    - Log Error: \[Root.GetRealName\] Has Encountered \[This.GetRealName\] (Country Type: \[This.GetCountryType\]) But Has Neither Communications With Them Nor An Active First Contact Site To Do So.
    - **The root scope:**
      - **Set Relation Flag:**
        - Who: Prev
        - Flag: Has Logged First Contact Error
      - Establish Communications No Message: Prev

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
