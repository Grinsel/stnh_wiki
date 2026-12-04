# enclave.289

- **Type:** Event
- **ID:** `enclave.289`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.289](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.289)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `overlord_enclaves_events.txt`

## Trigger Conditions

The event can only fire if:

- Target "loaned mercenary fleet" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - Is Leased: **yes**
  - Remember this as target *"mercenary_fleet"*
- **Pick a random owned fleet:**
  - **Where:**
    - Ship size is **Mercenary Starbase**
  - **The star system:**
    - Remember this as target *"mercenary_home_system"*
    - **Space Owner:**
      - Remember this as target *"mercenary_patron"*
- **The root scope:**
  - Remember this as target *"mercenary_enclave_country"*
- **Target "mercenary patron":**
  - Trigger event [enclave.290](https://www.stnewhorizons.org/ai/events/enclave.290.md) after 90 days
- **Target "mercenary fleet":**
  - **End Fleet Contract:**
    - Initiator: Event Target:Mercenary Enclave Country
    - Reason: Cancelled
  - Remove fleet flag *"fleet_on_loan"*
  - *@root = true*
  - **Set Location:**
    - **Target:** event_target:mercenary_home_system

## Triggered By (1)

Events that fire this event:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.285.md) (`enclave.285`) - via option 1 "It's a deal!", option 2 "It's a deal!", option 3 "It's a deal!", option 4 "It's a deal!", option 5 "It's a deal!", option 6 "It's a deal!"

## Triggers (1)

Events this event fires:

- [Commandeered Fleet Arrives.](https://www.stnewhorizons.org/ai/events/enclave.290.md) (`enclave.290`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.285.md) (`enclave.285`)
- depth 5: [`enclave.289`](https://www.stnewhorizons.org/ai/events/enclave.289.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
