# STH_disease.1

- **Type:** Event
- **ID:** `STH_disease.1`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_disease_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - Country flag *"ferengi_alliance"* is set
  - Is a Vulcan story empire
  - Country flag *"united_federation_of_planets"* is set
  - Is an Earth story empire
  - Country flag *"cardassian_union"* is set
  - Country flag *"romulan_star_empire"* is set
- **FROM:**
  - **Any one of:**
    - **The species:**
      - Species class is **Humanoid**
    - **The species:**
      - Species class is **Humanoid**
    - **The species:**
      - Species class is **Humanoid**
    - **The species:**
      - Species class is **HUM**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Randomly choose one of:**
    - **95:**
    - **5:**
      - **If the following is true:**
        - **The species:**
          - Species class is **Humanoid**
      - **Then do:**
        - Set leader flag *"bendiiSyndrome"*
        - **The root scope:**
          - Trigger event [STH_disease.100](https://www.stnewhorizons.org/ai/events/STH_disease.100.md) after 42000 days (random delay up to 7200 days)
      - **Otherwise, if:**
        - **The species:**
          - Species class is **Humanoid**
      - **Then do:**
        - Set leader flag *"dorekSyndrome"*
        - **The root scope:**
          - Trigger event [STH_disease.100](https://www.stnewhorizons.org/ai/events/STH_disease.100.md) after 36000 days (random delay up to 7200 days)
      - **Otherwise, if:**
        - **The species:**
          - Species class is **Humanoid**
      - **Then do:**
        - Set leader flag *"yarimFelSyndrome"*
        - **The root scope:**
          - Trigger event [STH_disease.100](https://www.stnewhorizons.org/ai/events/STH_disease.100.md) after 36000 days (random delay up to 7200 days)
      - **Otherwise, if:**
        - **The species:**
          - Species class is **HUM**
      - **Then do:**
        - Set leader flag *"irumodicSyndrome"*
        - **The root scope:**
          - Trigger event [STH_disease.100](https://www.stnewhorizons.org/ai/events/STH_disease.100.md) after 14400 days (random delay up to 720 days)

## Triggers (1)

Events this event fires:

- [\[From.GetName\] Diagnosed](https://www.stnewhorizons.org/ai/events/STH_disease.100.md) (`STH_disease.100`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_disease.1`](https://www.stnewhorizons.org/ai/events/STH_disease.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_disease.1`](https://www.stnewhorizons.org/ai/events/STH_disease.1.md) <- **this event**
- depth 1: [\[From.GetName\] Diagnosed](https://www.stnewhorizons.org/ai/events/STH_disease.100.md) (`STH_disease.100`)
- depth 2: [\[From.GetName\] Complications](https://www.stnewhorizons.org/ai/events/STH_disease.101.md) (`STH_disease.101`)
- depth 3: [\[From.GetName\] Retires](https://www.stnewhorizons.org/ai/events/STH_disease.102.md) (`STH_disease.102`)

## Flags set by this event

`bendiiSyndrome`, `dorekSyndrome`, `irumodicSyndrome`, `yarimFelSyndrome`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
