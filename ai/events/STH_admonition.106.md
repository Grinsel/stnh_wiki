# Romulan Sun Supernova

- **Type:** Event
- **ID:** `STH_admonition.106`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.106](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.106)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Sun Supernova (text key `STH_admonition.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCapital` ([image](https://www.stnewhorizons.org/pictures/romulanCapital.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

There is only one option available to us \[Root.GetRulerTitle\] \[Root.GetRulerName\], we must call for aid, the Star Empire simply does not have the resources to maintain order across our border worlds and evacuate the nearly 18 billion people on the homeworld, without taking into account the pitiful Remans on their dark black rock and the outlining colonies that branched off from Romulus since its founding.

Our advisors have recommended the following empires as potential saviours, the cloyingly sycophantic United Federation of Planets will be dying to help us, the feral Klingon Empire, the Cardassian Union would desire nothing more to hold us in their debt and finally the Tholian's have the ability to raise a fleet fast.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is player-controlled

## Options (4)

1. United Federation of Planets.
2. Klingon Empire.
3. Cardassian Union.
4. Tholian Assembly.

## Option 1 of 4: United Federation of Planets.

Button text key: `STH_admonition.106.a`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"united_federation_of_planets"* is set

### Effects

- **The owner:**
  - ***Behind the scenes:***
    - **Pick a random country:**
      - **Where:**
        - Country flag *"united_federation_of_planets"* is set
      - Set country flag *"romulan_nova_rescue_country"*
      - Remember this globally as target *"romulan_nova_rescue_country"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Flags set

`romulan_nova_rescue_country`

## Option 2 of 4: Klingon Empire.

Button text key: `STH_admonition.106.b`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"klingon_empire"* is set

### Effects

- **The owner:**
  - ***Behind the scenes:***
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_empire"* is set
      - Set country flag *"romulan_nova_rescue_country"*
      - Remember this globally as target *"romulan_nova_rescue_country"*

### Flags set

`romulan_nova_rescue_country`

## Option 3 of 4: Cardassian Union.

Button text key: `STH_admonition.106.c`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"cardassian_union"* is set

### Effects

- **The owner:**
  - ***Behind the scenes:***
    - **Pick a random country:**
      - **Where:**
        - Country flag *"cardassian_union"* is set
      - Set country flag *"romulan_nova_rescue_country"*
      - Remember this globally as target *"romulan_nova_rescue_country"*

### Flags set

`romulan_nova_rescue_country`

## Option 4 of 4: Tholian Assembly.

Button text key: `STH_admonition.106.d`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"tholian_assembly"* is set

### Effects

- **The owner:**
  - ***Behind the scenes:***
    - **Pick a random country:**
      - **Where:**
        - Country flag *"tholian_assembly"* is set
      - Set country flag *"romulan_nova_rescue_country"*
      - Remember this globally as target *"romulan_nova_rescue_country"*

### Flags set

`romulan_nova_rescue_country`

## Flags set by this event

`romulan_nova_rescue_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
