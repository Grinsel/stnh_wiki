# Stray Communiqué

- **Type:** Event
- **ID:** `espionage.1060`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1060](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1060)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Stray Communiqué (text key `espionage.1060.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_intelligence_report` ([image](https://www.stnewhorizons.org/pictures/intelligence_report.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

One of our Politicians on \[capital_scope.GetName\] has carelessly misplaced a bundle of sensitive materials, including an encryption key whose very existence outside of government facilities is a gross breach of protocol.

Our domestic authorities are scrambling to switch security platforms, as it's quite possible these materials may have fallen into hostile \[root.species.GetHandNamePlural\].

**Condition** (this text is used if):

- **Not:** Has authority type **Corporate**

## Description variant 2 of 2

One of our \[root.GetCorpRulerJobPlural\] on \[capital_scope.GetName\] has carelessly misplaced a bundle of sensitive materials, including an encryption key whose mere existence outside of strictly-defined zones is a gross breach of protocol.

Our security teams are scrambling to switch operating procedures, as it's quite possible these materials may have fallen into the \[root.species.GetHandNamePlural\] of our competitors.

**Condition** (this text is used if):

- Has authority type **Corporate**

## Trigger Conditions

The event can only fire if:

- Is a regular empire
- **Not:** Country flag *"recently_dropped_finderskeepers"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any playable country where:**
    - Has communications with The root scope
    - Has Spynetwork: **yes**
    - **Any Spynetwork:**
      - **Target:**
        - Is the same as The root scope
        - **Relative Encryption Decryption:**
          - **Target:** prev.owner
          - Value: fewer than 0.7
- **Then do:**
  - **Random Playable Country:**
    - **Where:**
      - Has communications with The root scope
      - **Not:** Is the same as The root scope
      - Has Spynetwork: **yes**
      - **Any Spynetwork:**
        - **Target:**
          - Is the same as The root scope
          - **Relative Encryption Decryption:**
            - **Target:** prev.owner
            - Value: fewer than 0.7
    - Remember this as target *"finderskeepers_country"*
    - Trigger event [espionage.1050](https://www.stnewhorizons.org/ai/events/espionage.1050.md)
- Set country flag *"recently_dropped_finderskeepers"* (7920 days)

## Options (3)

1. Oops...
2. Fire this incompetent, at once!
3. Fire this incompetent, at once!

## Option 1 of 3: Oops...

This button text is used if:

- **None of these:**
  - Is Authoritarian
  - Is Militarist
  - Is a Megacorp

Button text: Oops... (key `OOPS`)

### Effects

- **The root scope:**
  - Apply modifier **"Lost Encryption Key"** for 360 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 2 of 3: Fire this incompetent, at once!

Button text key: `espionage.1060.a`

**Tooltip:** *A Politician on our capital is fired and demoted.* (key `espionage.1060.a.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: more than 250

### Shows if

The option is only shown if:

- Is not a Megacorp
- **The capital planet:**
  - **Any Owned Pop Group:**

### Effects

- Gain Energy Credits -250
- **The capital planet:**
- **The root scope:**
  - Apply modifier **"Lost Encryption Key"** for 160 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x3)** if
  - Is Authoritarian OR Is Militarist

## Option 3 of 3: Fire this incompetent, at once!

Button text key: `espionage.1060.b`

**Tooltip:** *A \[root.GetCorpRulerJobIcon\] on our capital is fired and demoted.* (key `espionage.1060.b.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: more than 250

### Shows if

The option is only shown if:

- **Any one of:**
  - **All of:**
    - Is a Megacorp
    - Is Worker Coop Empire: **no**
    - **The capital planet:**
      - **Any Owned Pop Group:**
  - **All of:**
    - Is Worker Coop Empire: **yes**
    - **The capital planet:**
      - **Any Owned Pop Group:**

### Effects

- Gain Energy Credits -250
- **If the following is true:**
  - Is Worker Coop Empire: **yes**
- **Then do:**
  - **The capital planet:**
- **Otherwise:**
  - **The capital planet:**
- **The root scope:**
  - Apply modifier **"Lost Encryption Key"** for 160 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x3)** if
  - Is Authoritarian OR Is Militarist

## Triggered By (1)

Events that fire this event:

- [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Finders Keepers](https://www.stnewhorizons.org/ai/events/espionage.1050.md) (`espionage.1050`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md)
- depth 4: [Stray Communiqué](https://www.stnewhorizons.org/ai/events/espionage.1060.md) (`espionage.1060`) <- **this event**

## Flags set by this event

`recently_dropped_finderskeepers`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
