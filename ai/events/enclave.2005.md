# The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends

- **Type:** Event
- **ID:** `enclave.2005`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2005](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2005)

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

Esteemed Patron, the company is doing well, and our earnings are steadily increasing. Here are your dividends, along with an extra delivery of resources we recovered from a civilian client who defaulted on their payment.

## Options (3)

1. Excellent.
2. Excellent.
3. Excellent.

## Option 1 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade II**

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Energy Credits
  - `value = 6`
  - `min = 100`
  - `max = 1000`
- **Gain monthly resources (scaled):**
  - Resource: Minerals
  - `value = 12`
  - `min = 150`
  - `max = 2000`
- **Gain monthly resources (scaled):**
  - Resource: Food
  - `value = 6`
  - `min = 100`
  - `max = 1000`

## Option 2 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade IV**
  - Has active modifier **Mercenary Fleet Size Upgrade II**

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Energy Credits
  - `value = 12`
  - `min = 150`
  - `max = 2000`
- **Gain monthly resources (scaled):**
  - Resource: Minerals
  - `value = 18`
  - `min = 250`
  - `max = 5000`
- **Gain monthly resources (scaled):**
  - Resource: Food
  - `value = 12`
  - `min = 150`
  - `max = 2000`

## Option 3 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - Has active modifier **Mercenary Fleet Size Upgrade IV**

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Energy Credits
  - `value = 18`
  - `min = 250`
  - `max = 5000`
- **Gain monthly resources (scaled):**
  - Resource: Minerals
  - `value = 24`
  - `min = 350`
  - `max = 10000`
- **Gain monthly resources (scaled):**
  - Resource: Food
  - `value = 18`
  - `min = 250`
  - `max = 5000`

## Triggered By (1)

Events that fire this event:

- [`enclave.275`](https://www.stnewhorizons.org/ai/events/enclave.275.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`enclave.275`](https://www.stnewhorizons.org/ai/events/enclave.275.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`enclave.275`](https://www.stnewhorizons.org/ai/events/enclave.275.md)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2000.md) (`enclave.2000`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2005.md) (`enclave.2005`) <- **this event**
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2010.md) (`enclave.2010`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2015.md) (`enclave.2015`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2020.md) (`enclave.2020`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2025.md) (`enclave.2025`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
