# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4062`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4062](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4062)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_star_yellow` ([image](https://www.stnewhorizons.org/pictures/star_yellow.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Hidden:Owner:**
  - **Depending on:**
    - Trigger: Has Ethic
    - **Fanatic Spiritualist:**
      - After almost giving up hope, studying the accursed ceramic object for so long, we have reached a breakthrough! The container is a sacred relic, left in orbit as a sign, surely from the divine! The object is brimming with energy, which when decrypted reveals its hidden message: information on how to help us ascend by improving our research efforts! The only question now is... who sent this message?
    - **Spiritualist:**
      - After almost giving up hope, studying the accursed ceramic object for so long, we have reached a breakthrough! The container is a sacred relic, left in orbit as a sign, surely from the divine! The object is brimming with energy, which when decrypted reveals its hidden message: information on how to help us ascend by improving our research efforts! The only question now is... who sent this message?
    - **Gestalt Consciousness:**
      - **If the following is true:**
        - Has authority type **Machine Intelligence**
      - **Then do:**
        - After an extensive period of studying the confounding ceramic object without notable results, our scientific units have finally reached a breakthrough. The object does not exist in what we \[Root.Owner.GetSpeciesNamePlural\] know as three-dimensional spacetime, but rather it is a projection from a higher dimension. Analyzing it, as an umbra of a fourth dimensional object, we have accumulated enough data to decrypt its message. The object teaches us how to attain improvements in all fields of research. Only one question remains: Who or what sent this information?
      - **Otherwise:**
        - After almost giving up hope, studying the accursed ceramic object for so long, we have reached a breakthrough! The object isn't really there, but rather it is a projection from a higher dimension. Analyzing it, as a shadow of a fourth dimensional object, we have accumulated enough data to decrypt its message. The object teaches us how to improve in all fields of research. The only question now is... who sent this information?
    - **Fail text:**
      - After almost giving up hope, studying the accursed ceramic object for so long, we have reached a breakthrough! The object isn't really there, but rather it is a projection from a higher dimension. Analyzing it, as a shadow of a fourth dimensional object, we have accumulated enough data to decrypt its message. The object teaches us how to improve in all fields of research. The only question now is... who sent this information?

## Options (2)

1. Eureka!
2. Thanks to the powers that be!

## Option 1 of 2: Eureka!

Button text key: `BREAKTHROUGH`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Has **Fanatic Spiritualist** ethic
    - Has **Spiritualist** ethic

### Effects

- **The owner:**
  - Apply modifier **"Extra Dimensional Insights"** for 7200 days

## Option 2 of 2: Thanks to the powers that be!

Button text key: `anomaly.4062.spirit.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic

### Effects

- **The owner:**
  - Apply modifier **"Extra Dimensional Insights"** for 7200 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
