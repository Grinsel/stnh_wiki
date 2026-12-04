# Message from Cardassia Prime

- **Type:** Event
- **ID:** `STH_federation_flavour.149`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.149](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.149)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Message from Cardassia Prime (text key `STH_federation_flavour.149.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `cardassian_room` ([image](https://www.stnewhorizons.org/pictures/cardassian_room.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Greetings from across the border from your neighbours in the Cardassian Union, it has come to our attention that you are looking to welcome the Bajorans into your empire, let this be a friendly warning, the Bajorans cannot be trusted and from our experience are little more than petty terrorists, we would be more than willing to help you put them in their place should the need arise.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Target "cardassian union" exists
- **From:**
  - Country flag *"bajoran_republic"* is set
- **FromFrom:**
  - Situation Progress: more than 100
  - **Not:** Has Situation Flag: Federation Integration Bajor Cardassia

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader Class: Official OR Is Stnh Commander:
    - **Weights:**
      - `base = 2`
      - **Modifier:**
        - `factor = 10000`
        - Leader flag *"dukat"* is set OR Leader flag *"macet"* is set OR Leader flag *"enabrantain"* is set
    - Remember this as target *"cardassian_union_temp_leader"*

## Options (2)

1. This is no concern of yours \[cardassian_union_temp_leader.GetName\].
2. Perhaps we need to slow down and investigate these claims.

## Option 1 of 2: This is no concern of yours \[cardassian_union_temp_leader.GetName\].

Button text key: `STH_federation_flavour.149.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 150

### Effects

- **FromFrom:**
  - Set Situation Flag: Federation Integration Bajor Cardassia
  - +30 Add Situation Progress
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Apply opinion modifier *"opinion_trust"* towards Target "united federation of planets"
- Large Fixed Influence Cost: **yes**

## Option 2 of 2: Perhaps we need to slow down and investigate these claims.

Button text key: `STH_federation_flavour.149.b`

### Effects

- **FromFrom:**
  - Set Situation Flag: Federation Integration Bajor Cardassia
  - -250 Add Situation Progress
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Apply opinion modifier *"opinion_trust"* towards Target "united federation of planets"
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
