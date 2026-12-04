# Great House HQ in our Possession

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1503`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1503](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1503)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Great House HQ in our Possession (text key `STH_klingon_mechanics.1503.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

A headquaters belonging to one of Empire's Great Houses has fallen into our possession. It's former owner was unable to keep hold of the property and the shipyard that comes with it. This building comes with a small overhead, we can either keep it or dismantle it for resources.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- **FROM:**
  - Is Megastructure Type: The Great Houses of the Klingon Empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"klingon_house_mrek_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"klingon_house_mrek_hq"* is set
    - Remember this as target *"megas_1"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"klingon_house_mogh_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"klingon_house_mogh_hq"* is set
    - Remember this as target *"megas_2"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"klingon_house_antaak_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"klingon_house_antaak_hq"* is set
    - Remember this as target *"megas_3"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"klingon_house_duras_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"klingon_house_duras_hq"* is set
    - Remember this as target *"megas_4"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"klingon_house_gowron_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"klingon_house_gowron_hq"* is set
    - Remember this as target *"megas_5"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"klingon_house_mokai_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"klingon_house_mokai_hq"* is set
    - Remember this as target *"megas_6"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"klingon_house_konjah_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"klingon_house_konjah_hq"* is set
    - Remember this as target *"megas_7"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"klingon_house_koloth_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"klingon_house_koloth_hq"* is set
    - Remember this as target *"megas_8"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"klingon_house_kor_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"klingon_house_kor_hq"* is set
    - Remember this as target *"megas_9"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"klingon_house_kang_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"klingon_house_kang_hq"* is set
    - Remember this as target *"megas_10"*
- **If the following is true:**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: The Great Houses of the Klingon Empire
    - Megastructure flag *"klingon_house_martok_hq"* is set
- **Then do:**
  - **Random Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: The Great Houses of the Klingon Empire
      - Megastructure flag *"klingon_house_martok_hq"* is set
    - Remember this as target *"megas_11"*

## Options (23)

1. Dismantle the House of M'Rek HQ station.
2. Restore the House of M'Rek HQ station.
3. Dismantle the House of Mogh HQ station.
4. Restore the House of Mogh HQ station.
5. Dismantle the House of Antaak HQ station.
6. Restore the House of Antaak HQ station.
7. Dismantle the House of Duras HQ station.
8. Restore the House of Duras HQ station.
9. Dismantle the House of Gowron HQ station.
10. Restore the House of Gowron HQ station.
11. Dismantle the House of Mo'Kai HQ station.
12. Restore the House of Mo'Kai HQ station.
13. Dismantle the House of Konjah HQ station.
14. Restore the House of Konjah HQ station.
15. Dismantle the House of Koloth HQ station.
16. Restore the House of Koloth HQ station.
17. Dismantle the House of Kor HQ station.
18. Restore the House of Kor HQ station.
19. Dismantle the House of Kang HQ station.
20. Restore the House of Kang HQ station.
21. Dismantle the House of Martok HQ station.
22. Restore the House of Martok HQ station.
23. Back.

## Option 1 of 23: Dismantle the House of M'Rek HQ station.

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

## Option 2 of 23: Restore the House of M'Rek HQ station.

Button text key: `STH_klingon_mechanics.1503.b`

### Shows if

The option is only shown if:

- Target "megas 1" exists

### Effects

- Gain Minerals -400, Alloys -500
- **Target "megas 1":**
  - Remove Megastructure Flag: Klingon House Mrek Hq
  - Set Megastructure Flag: Reclaimed Great House Shipyard
  - Rename to **"Reclaimed Outpost"**

### Flags set

`reclaimed_great_house_shipyard`

## Option 3 of 23: Dismantle the House of Mogh HQ station.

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

## Option 4 of 23: Restore the House of Mogh HQ station.

Button text key: `STH_klingon_mechanics.1503.d`

### Shows if

The option is only shown if:

- Target "megas 2" exists

### Effects

- Gain Minerals -400, Alloys -500
- **Target "megas 2":**
  - Remove Megastructure Flag: Klingon House Mogh Hq
  - Set Megastructure Flag: Reclaimed Great House Shipyard
  - Rename to **"Reclaimed Outpost"**

### Flags set

`reclaimed_great_house_shipyard`

## Option 5 of 23: Dismantle the House of Antaak HQ station.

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

## Option 6 of 23: Restore the House of Antaak HQ station.

Button text key: `STH_klingon_mechanics.1503.f`

### Shows if

The option is only shown if:

- Target "megas 3" exists

### Effects

- Gain Minerals -400, Alloys -500
- **Target "megas 3":**
  - Remove Megastructure Flag: Klingon House Antaak Hq
  - Set Megastructure Flag: Reclaimed Great House Shipyard
  - Rename to **"Reclaimed Outpost"**

### Flags set

`reclaimed_great_house_shipyard`

## Option 7 of 23: Dismantle the House of Duras HQ station.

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

## Option 8 of 23: Restore the House of Duras HQ station.

Button text key: `STH_klingon_mechanics.1503.h`

### Shows if

The option is only shown if:

- Target "megas 4" exists

### Effects

- Gain Minerals -400, Alloys -500
- **Target "megas 4":**
  - Remove Megastructure Flag: Klingon House Duras Hq
  - Set Megastructure Flag: Reclaimed Great House Shipyard
  - Rename to **"Reclaimed Outpost"**

### Flags set

`reclaimed_great_house_shipyard`

## Option 9 of 23: Dismantle the House of Gowron HQ station.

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

## Option 10 of 23: Restore the House of Gowron HQ station.

Button text key: `STH_klingon_mechanics.1503.j`

### Shows if

The option is only shown if:

- Target "megas 5" exists

### Effects

- Gain Minerals -400, Alloys -500
- **Target "megas 5":**
  - Remove Megastructure Flag: Klingon House Gowron Hq
  - Set Megastructure Flag: Reclaimed Great House Shipyard
  - Rename to **"Reclaimed Outpost"**

### Flags set

`reclaimed_great_house_shipyard`

## Option 11 of 23: Dismantle the House of Mo'Kai HQ station.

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

## Option 12 of 23: Restore the House of Mo'Kai HQ station.

Button text key: `STH_klingon_mechanics.1503.l`

### Shows if

The option is only shown if:

- Target "megas 6" exists

### Effects

- Gain Minerals -400, Alloys -500
- **Target "megas 6":**
  - Remove Megastructure Flag: Klingon House Mokai Hq
  - Set Megastructure Flag: Reclaimed Great House Shipyard
  - Rename to **"Reclaimed Outpost"**

### Flags set

`reclaimed_great_house_shipyard`

## Option 13 of 23: Dismantle the House of Konjah HQ station.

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

## Option 14 of 23: Restore the House of Konjah HQ station.

Button text key: `STH_klingon_mechanics.1503.n`

### Shows if

The option is only shown if:

- Target "megas 7" exists

### Effects

- Gain Minerals -400, Alloys -500
- **Target "megas 7":**
  - Remove Megastructure Flag: Klingon House Konjah Hq
  - Set Megastructure Flag: Reclaimed Great House Shipyard
  - Rename to **"Reclaimed Outpost"**

### Flags set

`reclaimed_great_house_shipyard`

## Option 15 of 23: Dismantle the House of Koloth HQ station.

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

## Option 16 of 23: Restore the House of Koloth HQ station.

Button text key: `STH_klingon_mechanics.1503.p`

### Shows if

The option is only shown if:

- Target "megas 8" exists

### Effects

- Gain Minerals -400, Alloys -500
- **Target "megas 8":**
  - Remove Megastructure Flag: Klingon House Koloth Hq
  - Set Megastructure Flag: Reclaimed Great House Shipyard
  - Rename to **"Reclaimed Outpost"**

### Flags set

`reclaimed_great_house_shipyard`

## Option 17 of 23: Dismantle the House of Kor HQ station.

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

## Option 18 of 23: Restore the House of Kor HQ station.

Button text key: `STH_klingon_mechanics.1503.r`

### Shows if

The option is only shown if:

- Target "megas 9" exists

### Effects

- Gain Minerals -400, Alloys -500
- **Target "megas 9":**
  - Remove Megastructure Flag: Klingon House Kor Hq
  - Set Megastructure Flag: Reclaimed Great House Shipyard
  - Rename to **"Reclaimed Outpost"**

### Flags set

`reclaimed_great_house_shipyard`

## Option 19 of 23: Dismantle the House of Kang HQ station.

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

## Option 20 of 23: Restore the House of Kang HQ station.

Button text key: `STH_klingon_mechanics.1503.t`

### Shows if

The option is only shown if:

- Target "megas 10" exists

### Effects

- Gain Minerals -400, Alloys -500
- **Target "megas 10":**
  - Remove Megastructure Flag: Klingon House Kang Hq
  - Set Megastructure Flag: Reclaimed Great House Shipyard
  - Rename to **"Reclaimed Outpost"**

### Flags set

`reclaimed_great_house_shipyard`

## Option 21 of 23: Dismantle the House of Martok HQ station.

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

## Option 22 of 23: Restore the House of Martok HQ station.

Button text key: `STH_klingon_mechanics.1503.v`

### Shows if

The option is only shown if:

- Target "megas 11" exists

### Effects

- Gain Minerals -400, Alloys -500
- **Target "megas 11":**
  - Remove Megastructure Flag: Klingon House Martok Hq
  - Set Megastructure Flag: Reclaimed Great House Shipyard
  - Rename to **"Reclaimed Outpost"**

### Flags set

`reclaimed_great_house_shipyard`

## Option 23 of 23: Back.

Button text key: `STH_klingon_mechanics.1504.z`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_megastructure_built`

## Flags set by this event

`reclaimed_great_house_shipyard`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
