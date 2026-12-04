# Enlightenment Completed

- **Type:** Event
- **ID:** `preftl.1105`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1105](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Enlightenment Completed (text key `observation.2000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM.capital_scope`
- **Picture:** `GFX_evt_early_space_age` ([image](https://www.stnewhorizons.org/pictures/early_space_age.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The thousands of scientists and advisors we sent to \[From.home_planet.GetName\] have finally completed the arduous task of bringing the local civilization up to an early FTL level of technology. Under their new unified government, the aliens now style themselves as the "\[From.GetName\]" and they have offered to become our vassals.

We have ceded full control of the system and dismantled our Observation Post, as per the conditions of our treaty with them. All that remains is deciding if we shall guide them further on in the stellar trek.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_enlightenment_timed"* (7200 days)
- **If the following is true:**
  - **FROM:**
    - Country flag *"started_enlightening_from_ancient_era"* is set
- **Then do:**
  - **FROM:**
    - Remove country flag *"started_enlightening_from_ancient_era"*
  - Set country flag *"uplifted_ancient_age_preftl"*
- **FROM:**
  - Remember this as target *"new_ftl_country"*
  - Establish Communications No Message: Root
  - Remove Pre Ftl Flags: **yes**
  - Set country flag *"was_enlightened"*
  - Apply opinion modifier *"opinion_enlightened_us"* towards The root scope
  - **If the following is true:**
    - **The root scope:**
      - Country flag *"stnh_sleeping_giant"* is set
  - **Then do:**
    - **If the following is true:**
      - **The root scope:**
        - Has **Fanatic Xenophobe** ethic
    - **Then do:**
      - **Set Subject Of:**
        - Who: Root
        - Preset: Thrall
    - **If the following is true:**
      - **The root scope:**
        - Has **Fanatic Xenophile** ethic
    - **Then do:**
      - **Set Subject Of:**
        - Who: Root
        - Preset: Signatory
    - **If the following is true:**
      - **The root scope:**
        - Has **Fanatic Spiritualist** ethic
    - **Then do:**
      - **Set Subject Of:**
        - Who: Root
        - Preset: Dominion
      - Shift Ethic: Fanatic Spiritualist
    - **If the following is true:**
      - **The root scope:**
        - Has **Fanatic Materialist** ethic
    - **Then do:**
      - **Set Subject Of:**
        - Who: Root
        - Preset: Satellite
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
      - **Target:**
        - Is the same as Target "new ftl country"
    - +100 Add Loyalty
  - **The capital planet:**
    - **Observation Outpost:**
      - Dismantle: **yes**
    - **The star system:**
      - **If the following is true:**
        - **Starbase:**
          - **The owner:**
            - Is the same as The root scope
      - **Then do:**
        - **Starbase:**
          - **The owner:**
            - Remember this as target *"previous_system_owner"*
          - Transfer ownership to: Target "new ftl country"
          - **If the following is true:**
            - Has Starbase Size: Outpost
          - **Then do:**
            - Set starbase size: **Starbase (Level I)**
      - **Every System Planet:**
        - **Where:**
          - The owner exists
          - **The owner:**
            - Is the same as The root scope
        - Transfer ownership to: Target "new ftl country"
  - **Target "new ftl country":**
    - Stnh Achieve Ftl Effect: **yes**
- Establish Communications No Message: From
- **Establish Contact:**
  - Who: From
  - Location: FROM.Capital Scope.Solar System

## Options (2)

1. This is a great day.
2. You are ready to face the galaxy alone.

## Option 1 of 2: This is a great day.

Button text key: `observation.2000.a`

**Tooltip:** *Gain \[From.GetName\] as a Subject.* (key `observation.2000.a.tt`)

### Effects

- Set country flag *"vassalized_the_pre_ftl"*
- **If the following is true:**
  - **The root scope:**
    - Country flag *"stnh_sleeping_giant"* is set
- **Then do:**
  - **If the following is true:**
    - **The root scope:**
      - Has **Fanatic Xenophobe** ethic
  - **Then do:**
    - **Set Subject Of:**
      - Who: Root
      - Preset: Thrall
  - **If the following is true:**
    - **The root scope:**
      - Has **Fanatic Xenophile** ethic
  - **Then do:**
    - **Set Subject Of:**
      - Who: Root
      - Preset: Signatory
  - **If the following is true:**
    - **The root scope:**
      - Has **Fanatic Spiritualist** ethic
  - **Then do:**
    - **Set Subject Of:**
      - Who: Root
      - Preset: Dominion
    - Shift Ethic: Fanatic Spiritualist
  - **If the following is true:**
    - **The root scope:**
      - Has **Fanatic Materialist** ethic
  - **Then do:**
    - **Set Subject Of:**
      - Who: Root
      - Preset: Satellite

### Flags set

`vassalized_the_pre_ftl`

## Option 2 of 2: You are ready to face the galaxy alone.

Button text key: `observation.2000.b`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 18`
  - `min = 250`
  - `max = 1500`

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - Country flag *"vassalized_the_pre_ftl"* is set
- **Then do:**
  - **FROM:**
    - **If the following is true:**
      - **The root scope:**
        - Country type is **Fail text**
    - **Then do:**
      - **If the following is true:**
        - **The root scope:**
          - Has valid civic: **Inward Perfection**
      - **Then do:**
        - **Set Subject Of:**
          - Who: Root
          - Preset: Tributary
          - Allow Instant Negotiation: **yes**
      - **Otherwise:**
        - **Set Subject Of:**
          - Who: Root
          - Preset: Protectorate
          - Allow Instant Negotiation: **yes**
- Establish Communications No Message: From
- **Establish Contact:**
  - Who: From
  - Location: FROM.Capital Scope.Solar System

## Triggered By (1)

Events that fire this event:

- [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md)
- depth 2: [Enlightenment Completed](https://www.stnewhorizons.org/ai/events/preftl.1105.md) (`preftl.1105`) <- **this event**

## Flags set by this event

`recent_enlightenment_timed`, `uplifted_ancient_age_preftl`, `vassalized_the_pre_ftl`, `was_enlightened`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
