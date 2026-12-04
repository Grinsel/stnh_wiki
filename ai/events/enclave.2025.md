# The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends

- **Type:** Event
- **ID:** `enclave.2025`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2025](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2025)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends (text key `enclave.2000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_mercenary_enclave` ([image](https://www.stnewhorizons.org/pictures/mercenary_enclave.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

Esteemed Patron, the company is going through difficult times. We lost several civilian clients, and various of our other operations ended in costly failures. We are setting up a restructuring plan that will cut expenditures across the board, and we will be letting some of our staff go.

Rest assured that we worked tirelessly to bring you your dividends, and that this misfortune is only temporary.

## Options (5)

1. Disappointing.
2. You're fired. See the Board about your severance package.
3. Let us help instead.
4. Let us help instead.
5. Let us help instead.

## Option 1 of 5: Disappointing.

Button text key: `enclave.2025.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Energy Credits
  - `value = 6`
  - `min = 100`
  - `max = 1000`
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - Apply modifier **"Financial Troubles"** for 3600 days

## Option 2 of 5: You're fired. See the Board about your severance package.

Button text key: `enclave.2025.b`

### Effects

- **Target "mercenary enclave country":**
  - **Ruler:**
    - **Kill leader:**
      - Show Notification: **no**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - Apply modifier **"Financial Troubles"** for 1000 days
    - **Create a new leader:**
      - Class: Random Ruler
      - Species: Owner Main Species
      - Name:
      - +1 Skill
    - Set Leader: Last Created Leader

## Option 3 of 5: Let us help instead.

Button text key: `enclave.2025.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 1000

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade II**

### Effects

- Huge Fixed Energy Cost: **yes**
- Medium Fixed Influence Reward: **yes**
- **Target "mercenary enclave country":**
  - **Add Trust:**
    - Who: Root
    - `amount = 20`

## Option 4 of 5: Let us help instead.

Button text key: `enclave.2025.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 2500

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade IV**
  - Has active modifier **Mercenary Fleet Size Upgrade II**

### Effects

- Massive Fixed Energy Cost: **yes**
- Medium Large Fixed Influence Reward: **yes**
- **Target "mercenary enclave country":**
  - **Add Trust:**
    - Who: Root
    - `amount = 20`

## Option 5 of 5: Let us help instead.

Button text key: `enclave.2025.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 10000

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - Has active modifier **Mercenary Fleet Size Upgrade IV**

### Effects

- Gain Energy Credits -10000
- Large Fixed Influence Reward: **yes**
- **Target "mercenary enclave country":**
  - **Add Trust:**
    - Who: Root
    - `amount = 20`

## Triggered By (1)

Events that fire this event:

- [`enclave.275`](https://www.stnewhorizons.org/ai/events/enclave.275.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`enclave.275`](https://www.stnewhorizons.org/ai/events/enclave.275.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`enclave.275`](https://www.stnewhorizons.org/ai/events/enclave.275.md)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2000.md) (`enclave.2000`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2005.md) (`enclave.2005`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2010.md) (`enclave.2010`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2015.md) (`enclave.2015`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2020.md) (`enclave.2020`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2025.md) (`enclave.2025`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
