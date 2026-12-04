# enclave.275

- **Type:** Event
- **ID:** `enclave.275`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.275](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.275)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `overlord_enclaves_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Ship size is **Mercenary Starbase**
  - **The star system:**
    - **Space Owner:**
      - Remember this as target *"mercenary_patron"*
- **The root scope:**
  - Remember this as target *"mercenary_enclave_country"*
- **Target "mercenary patron":**
  - **Randomly choose one of:**
    - **24:**
      - Trigger event [enclave.2000](https://www.stnewhorizons.org/ai/events/enclave.2000.md)
    - **24:**
      - Trigger event [enclave.2005](https://www.stnewhorizons.org/ai/events/enclave.2005.md)
    - **24:**
      - Trigger event [enclave.2010](https://www.stnewhorizons.org/ai/events/enclave.2010.md)
    - **24:**
      - **Modifier:**
        - `factor = 0`
        - **Target "mercenary patron":**
          - Used Naval Capacity Percent: more than 0.95
      - Trigger event [enclave.2015](https://www.stnewhorizons.org/ai/events/enclave.2015.md)
    - **2:**
      - Trigger event [enclave.2020](https://www.stnewhorizons.org/ai/events/enclave.2020.md)
    - **2:**
      - Trigger event [enclave.2025](https://www.stnewhorizons.org/ai/events/enclave.2025.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- **Start Situation:**
  - Type: Mercenary Dividends
  - **Target:** root
- Destroy Situation: From

## Triggers (6)

Events this event fires:

- [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2000.md) (`enclave.2000`) - from the event's own effects (not a specific option)
- [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2005.md) (`enclave.2005`) - from the event's own effects (not a specific option)
- [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2010.md) (`enclave.2010`) - from the event's own effects (not a specific option)
- [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2015.md) (`enclave.2015`) - from the event's own effects (not a specific option)
- [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2020.md) (`enclave.2020`) - from the event's own effects (not a specific option)
- [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2025.md) (`enclave.2025`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`enclave.275`](https://www.stnewhorizons.org/ai/events/enclave.275.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`enclave.275`](https://www.stnewhorizons.org/ai/events/enclave.275.md) <- **this event**
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2000.md) (`enclave.2000`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2005.md) (`enclave.2005`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2010.md) (`enclave.2010`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2015.md) (`enclave.2015`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2020.md) (`enclave.2020`)
- depth 1: [The \[mercenary_enclave_country.GetName\] Enclave Pays Dividends](https://www.stnewhorizons.org/ai/events/enclave.2025.md) (`enclave.2025`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
