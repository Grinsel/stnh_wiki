# Operative Defects

- **Type:** Event
- **ID:** `operation.5045`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5045](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5045)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Operative Defects (text key `operation.5045.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target.capital_scope`
- **Picture:** `GFX_evt_operative_chase` ([image](https://www.stnewhorizons.org/pictures/operative_chase.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our Spymaster in the \[from.target.GetName\], \[from.spynetwork.leader.GetName\], reports a drastic failure in \[from.spynetwork.leader.GetHisHer\] process for screening operatives. Word from the \[from.target.GetAdj\] capital is that \[root.GetOperativeRoleIndefiniteArticle\] has chosen to defect.

It seems that the \[root.GetOperativeRole\] has grown more sympathetic towards the culture and founding ethics of the \[from.target.GetName\], in opposition to our own. Our screening process has failed in that it is supposed to rule out such flakiness.

**Condition** (this text is used if):

- Country flag *"operative_defects_culture"* is set

## Description variant 2 of 2

Our Spymaster in the \[from.target.GetName\], \[from.spynetwork.leader.GetName\], reports a drastic failure in \[from.spynetwork.leader.GetHisHer\] process for screening operatives. Word from the \[from.target.GetAdj\] capital is that \[root.GetOperativeRoleIndefiniteArticle\] has chosen to defect.

Despite the fact we are supposed to be able to screen out such disloyalty, the \[root.GetOperativeRole\] has been 'turned' - either by act of Counter-Espionage, or some innate sympathy towards \[from.target.GetName\] which we were unable to detect before.

**Condition** (this text is used if):

- Country flag *"operative_defects_turned"* is set

## Trigger Conditions

The event can only fire if:

- The source exists
- Is a regular empire
- **The source -> Target:**
  - Is not homicidal

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
  - Operation Choose Operative Role: **yes**
- Set country flag *"recent_op_operative_defects"* (600 days)
- **Randomly choose one of:**
  - **1:**
    - **Modifier:**
      - `factor = 2`
      - **Any one of:**
        - **Has Opposing Ethics:**
          - COUNTRY1: Root
          - COUNTRY2: From.Target
        - **All of:**
          - Is Autocracy: OR Is Oligarchy:
          - **The source -> Target:**
            - Has valid civic: **Shared Burdens**
    - **Modifier:**
      - `factor = 0`
      - **The source -> Target:**
        - Is a Gestalt Consciousness
    - Set country flag *"operative_defects_culture"*
  - **3:**
    - **Modifier:**
      - `factor = 2`
      - **The root scope:**
        - **Relative Encryption Decryption:**
          - **Target:** from.target
          - Value: fewer than 0.7
    - Set country flag *"operative_defects_turned"*

## Options (3)

1. So be it.
2. Get your house in order, \[from.spynetwork.leader.GetName\]!
3. Disavow.

## Option 1 of 3: So be it.

Button text key: `operation.5045.a`

**Tooltip:** *If the \[from.target.GetName\] have a Spy Network on us, they will be warned of a plot against them. They may identify us if their Codebreaking is superior to our Encryption.* (key `operation.5045.a.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 20

### Effects

- **The source:**
  - Set Espionage Operation Progress Locked: **no**
- Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **The source:**
    - **If the following is true:**
      - Has Espionage Category: Provocation OR Has Espionage Category: Sabotage
      - **Any Spynetwork:**
        - **The owner:**
          - Is the same as The source -> Target
        - **Target:**
          - Is the same as The root scope
    - **Then do:**
      - **The owner:**
        - Remember this as target *"insidious_plot_country"*
      - **Target:**
        - Trigger event [espionage.1070](https://www.stnewhorizons.org/ai/events/espionage.1070.md) after 10 days
    - **Otherwise, if:**
      - **No Scope:**
        - **Any Spynetwork:**
          - **The owner:**
            - Is the same as The source -> Target
          - **Target:**
            - Is the same as The root scope
    - **Then do:**
      - **The owner:**
        - Remember this as target *"insidious_plot_country"*
      - **Target:**
        - Trigger event [espionage.1080](https://www.stnewhorizons.org/ai/events/espionage.1080.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- [`espionage.1080`](https://www.stnewhorizons.org/ai/events/espionage.1080.md)

## Option 2 of 3: Get your house in order, \[from.spynetwork.leader.GetName\]!

Button text key: `operation.5045.b`

**Tooltip:** *50% chance that if the \[from.target.GetName\] have a Spy Network on us, they will be warned of a plot against them. They may identify us if their Codebreaking is superior to our Encryption.* (key `operation.5045.b.tooltip`)

### Shows if

The option is only shown if:

- **The source -> Spynetwork:**
  - **Not:** Has active modifier **Rigorous Screening of Operatives**

### Effects

- **The source:**
  - Set Espionage Operation Progress Locked: **no**
- Apply modifier **"Rigorous Screening of Operatives"** for 360 days
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **1:**
      - **The source:**
        - **If the following is true:**
          - Has Espionage Category: Provocation OR Has Espionage Category: Sabotage
          - **No Scope:**
            - **Any Spynetwork:**
              - **The owner:**
                - Is the same as The source -> Target
              - **Target:**
                - Is the same as The root scope
        - **Then do:**
          - **The owner:**
            - Remember this as target *"insidious_plot_country"*
          - **Target:**
            - Trigger event [espionage.1070](https://www.stnewhorizons.org/ai/events/espionage.1070.md) after 10 days
        - **Otherwise, if:**
          - **No Scope:**
            - **Any Spynetwork:**
              - **The owner:**
                - Is the same as The source -> Target
              - **Target:**
                - Is the same as The root scope
        - **Then do:**
          - **The owner:**
            - Remember this as target *"insidious_plot_country"*
          - **Target:**
            - Trigger event [espionage.1080](https://www.stnewhorizons.org/ai/events/espionage.1080.md) after 10 days
    - **1:**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x5)** if Is Authoritarian

### Triggers events

- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- [`espionage.1080`](https://www.stnewhorizons.org/ai/events/espionage.1080.md)

## Option 3 of 3: Disavow.

Button text key: `DISAVOW`

### Effects

- ***Behind the scenes:***
  - **The root scope:**
    - Set country flag *"has_disavowed_operative"* (36000 days)
    - Set country flag *"burn_notice_achievement"*
- **The source:**
  - Destroy Espionage Operation: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x4)** if
  - **Relative Encryption Decryption:**
    - **Target:** from.target
    - Value: fewer than 0.85

### Flags set

`burn_notice_achievement`, `has_disavowed_operative`

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"operative_defects_turned"*

## Triggers (2)

Events this event fires:

- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`) - from option 1, option 2
- [`espionage.1080`](https://www.stnewhorizons.org/ai/events/espionage.1080.md) - from option 1, option 2

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- depth 2: [Operative Defects](https://www.stnewhorizons.org/ai/events/operation.5045.md) (`operation.5045`) <- **this event**

## Flags set by this event

`burn_notice_achievement`, `has_disavowed_operative`, `operative_defects_culture`, `operative_defects_turned`, `recent_op_operative_defects`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
