# Great House HQ in our Possession

- **Type:** Event
- **ID:** `STH_klingon_houses.21`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.21](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** Great House HQ in our Possession (text key `STH_klingon_mechanics.1503.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

A headquaters belonging to one of Empire's Great Houses has fallen into our possession. It's former owner was unable to keep hold of the property and the shipyard that comes with it. This building comes with a small overhead, we can either keep it or dismantle it for resources.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"gh_mrek_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"gh_mrek_hq"* is set
    - Remember this as target *"megas_1"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"gh_mogh_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"gh_mogh_hq"* is set
    - Remember this as target *"megas_2"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"gh_antaak_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"gh_antaak_hq"* is set
    - Remember this as target *"megas_3"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"gh_duras_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"gh_duras_hq"* is set
    - Remember this as target *"megas_4"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"gh_gowron_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"gh_gowron_hq"* is set
    - Remember this as target *"megas_5"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"gh_mokai_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"gh_mokai_hq"* is set
    - Remember this as target *"megas_6"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"gh_konjah_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"gh_konjah_hq"* is set
    - Remember this as target *"megas_7"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"gh_koloth_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"gh_koloth_hq"* is set
    - Remember this as target *"megas_8"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"gh_kor_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"gh_kor_hq"* is set
    - Remember this as target *"megas_9"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"gh_kang_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"gh_kang_hq"* is set
    - Remember this as target *"megas_10"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"gh_martok_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"gh_martok_hq"* is set
    - Remember this as target *"megas_11"*

## Options (12)

1. Dismantle the House of M'Rek HQ station.
2. Dismantle the House of Mogh HQ station.
3. Dismantle the House of Antaak HQ station.
4. Dismantle the House of Duras HQ station.
5. Dismantle the House of Gowron HQ station.
6. Dismantle the House of Mo'Kai HQ station.
7. Dismantle the House of Konjah HQ station.
8. Dismantle the House of Koloth HQ station.
9. Dismantle the House of Kor HQ station.
10. Dismantle the House of Kang HQ station.
11. Dismantle the House of Martok HQ station.
12. Back.

## Option 1 of 12: Dismantle the House of M'Rek HQ station.

Button text key: `STH_klingon_mechanics.1503.a`

### Shows if

The option is only shown if:

- Target "megas 1" exists

### Effects

- Tiny Materials Bundle: **yes**
- **Target "megas 1":**
  - Remove Megastructure: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 2 of 12: Dismantle the House of Mogh HQ station.

Button text key: `STH_klingon_mechanics.1503.c`

### Shows if

The option is only shown if:

- Target "megas 2" exists

### Effects

- Tiny Materials Bundle: **yes**
- **Target "megas 2":**
  - Remove Megastructure: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 3 of 12: Dismantle the House of Antaak HQ station.

Button text key: `STH_klingon_mechanics.1503.e`

### Shows if

The option is only shown if:

- Target "megas 3" exists

### Effects

- Tiny Materials Bundle: **yes**
- **Target "megas 3":**
  - Remove Megastructure: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 4 of 12: Dismantle the House of Duras HQ station.

Button text key: `STH_klingon_mechanics.1503.g`

### Shows if

The option is only shown if:

- Target "megas 4" exists

### Effects

- Tiny Materials Bundle: **yes**
- **Target "megas 4":**
  - Remove Megastructure: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 5 of 12: Dismantle the House of Gowron HQ station.

Button text key: `STH_klingon_mechanics.1503.i`

### Shows if

The option is only shown if:

- Target "megas 5" exists

### Effects

- Tiny Materials Bundle: **yes**
- **Target "megas 5":**
  - Remove Megastructure: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 6 of 12: Dismantle the House of Mo'Kai HQ station.

Button text key: `STH_klingon_mechanics.1503.k`

### Shows if

The option is only shown if:

- Target "megas 6" exists

### Effects

- Tiny Materials Bundle: **yes**
- **Target "megas 6":**
  - Remove Megastructure: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 7 of 12: Dismantle the House of Konjah HQ station.

Button text key: `STH_klingon_mechanics.1503.m`

### Shows if

The option is only shown if:

- Target "megas 7" exists

### Effects

- Tiny Materials Bundle: **yes**
- **Target "megas 7":**
  - Remove Megastructure: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 8 of 12: Dismantle the House of Koloth HQ station.

Button text key: `STH_klingon_mechanics.1503.o`

### Shows if

The option is only shown if:

- Target "megas 8" exists

### Effects

- Tiny Materials Bundle: **yes**
- **Target "megas 8":**
  - Remove Megastructure: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 9 of 12: Dismantle the House of Kor HQ station.

Button text key: `STH_klingon_mechanics.1503.q`

### Shows if

The option is only shown if:

- Target "megas 9" exists

### Effects

- Tiny Materials Bundle: **yes**
- **Target "megas 9":**
  - Remove Megastructure: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 10 of 12: Dismantle the House of Kang HQ station.

Button text key: `STH_klingon_mechanics.1503.s`

### Shows if

The option is only shown if:

- Target "megas 10" exists

### Effects

- Tiny Materials Bundle: **yes**
- **Target "megas 10":**
  - Remove Megastructure: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 11 of 12: Dismantle the House of Martok HQ station.

Button text key: `STH_klingon_mechanics.1503.u`

### Shows if

The option is only shown if:

- Target "megas 11" exists

### Effects

- Tiny Materials Bundle: **yes**
- **Target "megas 11":**
  - Remove Megastructure: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 12 of 12: Back.

Button text key: `STH_klingon_mechanics.1504.z`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.20`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.20.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_houses.20`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.20.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_houses.20`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.20.md)
- depth 1: [Great House HQ in our Possession](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.21.md) (`STH_klingon_houses.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
