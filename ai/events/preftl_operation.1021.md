# Compelling the Crowds

- **Type:** Event
- **ID:** `preftl_operation.1021`
- **Listed in:** [Events > preftl_operation](https://www.stnewhorizons.org/ai/events/groups/preftl-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1021](https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_operation` (faction: generic, category: misc, 25 events)
- **Title:** Compelling the Crowds (text key `preftl_operation.1016.name`)
- **Triggered only:** No (can fire on its own when its trigger conditions are met)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target.capital_scope`
- **Based on event:** [Compelling the Crowds](https://www.stnewhorizons.org/ai/events/preftl_operation.1018.md) (`preftl_operation.1018`) (inherits its definition)
- **Picture:** `GFX_evt_friendly_infiltration` ([image](https://www.stnewhorizons.org/pictures/friendly_infiltration.webp))
- **Source file:** `first_contact_dlc_operations_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Depending on:**
  - Trigger: Has Country Flag
  - **Shifting Pre Ftl Ethic To Authoritarian:**
    - $preftl_operation.1016.intro.poor$ $preftl_operation.1019.autho$
  - **Shifting Pre Ftl Ethic To Egalitarian:**
    - $preftl_operation.1016.intro.poor$ $preftl_operation.1019.egali$
  - **Shifting Pre Ftl Ethic To Materialist:**
    - $preftl_operation.1016.intro.poor$ $preftl_operation.1019.mater$
  - **Shifting Pre Ftl Ethic To Militarist:**
    - $preftl_operation.1016.intro.poor$ $preftl_operation.1016.milit$
  - **Shifting Pre Ftl Ethic To Pacifist:**
    - $preftl_operation.1016.intro.poor$ $preftl_operation.1016.pacif$
  - **Shifting Pre Ftl Ethic To Xenophile:**
    - $preftl_operation.1016.intro.poor$ $preftl_operation.1016.phile$
  - **Shifting Pre Ftl Ethic To Xenophobe:**
    - $preftl_operation.1016.intro.poor$ $preftl_operation.1019.phobe$
  - **Shifting Pre Ftl Ethic To Spiritualist:**
    - $preftl_operation.1016.intro.poor$ $preftl_operation.1016.spiri$
  - **Fail text:**
    - $preftl_operation.1016.intro.poor$ $preftl_operation.1019.mater$

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pre Ftl Indoctrinate Operation Result:**
  - -4 BONUS

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The source:**
  - **Spynetwork:**
    - **Add Spy Network Level On Success Effect:**
      - -5 VALUE
  - Destroy Espionage Operation: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
