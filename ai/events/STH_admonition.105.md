# STH_admonition.105

- **Type:** Event
- **ID:** `STH_admonition.105`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.105](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.105)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_admonition_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is AI-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"united_federation_of_planets"* is set
      - Is player-controlled
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"united_federation_of_planets"* is set
      - Set country flag *"romulan_nova_rescue_country"*
      - Set country flag *"romulan_nova_rescue_country_selected"*
      - Remember this globally as target *"romulan_nova_rescue_country"*
      - *Log: "STH_admonition.105 - UFP"*
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"klingon_empire"* is set
      - Is player-controlled
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_empire"* is set
      - Set country flag *"romulan_nova_rescue_country"*
      - Set country flag *"romulan_nova_rescue_country_selected"*
      - Remember this globally as target *"romulan_nova_rescue_country"*
      - *Log: "STH_admonition.105 - Klingon"*
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"cardassian_union"* is set
      - Is player-controlled
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"cardassian_union"* is set
      - Set country flag *"romulan_nova_rescue_country"*
      - Set country flag *"romulan_nova_rescue_country_selected"*
      - Remember this globally as target *"romulan_nova_rescue_country"*
      - *Log: "STH_admonition.105 - Cardassian"*
  - **Otherwise:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"united_federation_of_planets"* is set
      - Set country flag *"romulan_nova_rescue_country"*
      - Set country flag *"romulan_nova_rescue_country_selected"*
      - Remember this globally as target *"romulan_nova_rescue_country"*
      - *Log: "STH_admonition.105 - UFP"*

## Flags set by this event

`romulan_nova_rescue_country`, `romulan_nova_rescue_country_selected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
