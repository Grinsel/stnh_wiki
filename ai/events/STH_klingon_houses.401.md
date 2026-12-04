# STH_klingon_houses.401

- **Type:** Event
- **ID:** `STH_klingon_houses.401`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.401](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.401)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- ruler exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country flag *"klingon_ruling_house"* is set
  - Remove country flag *"klingon_ruling_house"*
- **If the following is true:**
  - **Ruler:**
    - **None of these:**
      - Leader flag *"leader_klingon_house_antaak"* is set
      - Leader flag *"leader_klingon_house_mogh"* is set
      - Leader flag *"leader_klingon_house_mrek"* is set
      - Leader flag *"leader_klingon_house_mokai"* is set
      - Leader flag *"leader_klingon_house_duras"* is set
      - Leader flag *"leader_klingon_house_gowron"* is set
      - Leader flag *"leader_klingon_house_martok"* is set
      - Leader flag *"leader_klingon_house_kor"* is set
      - Leader flag *"leader_klingon_house_koloth"* is set
      - Leader flag *"leader_klingon_house_kang"* is set
      - Leader flag *"leader_klingon_house_konjah"* is set
      - Leader flag *"leader_klingon_house_dgor"* is set
      - Leader flag *"leader_klingon_house_noggra"* is set
      - Leader flag *"leader_klingon_house_palkar"* is set
      - Leader flag *"leader_klingon_house_tkuvma"* is set
      - Leader flag *"leader_klingon_house_gorkon"* is set
      - Leader flag *"leader_klingon_house_ktohmaag"* is set
      - Leader flag *"leader_klingon_house_kmpec"* is set
      - Leader flag *"leader_klingon_house_kruge"* is set
      - Leader flag *"leader_klingon_house_vrag"* is set
      - Leader flag *"leader_klingon_house_mowga"* is set
- **Then do:**
  - **Ruler:**
    - **Randomly choose one of:**
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Mrek: **yes**
        - Set leader flag *"leader_klingon_house_mrek"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Duras: **yes**
        - Set leader flag *"leader_klingon_house_duras"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Mogh: **yes**
        - Set leader flag *"leader_klingon_house_mogh"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Martok: **yes**
        - Set leader flag *"leader_klingon_house_martok"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Antaak: **yes**
        - Set leader flag *"leader_klingon_house_antaak"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Mokai: **yes**
        - Set leader flag *"leader_klingon_house_mokai"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Konjah: **yes**
        - Set leader flag *"leader_klingon_house_konjah"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Kor: **yes**
        - Set leader flag *"leader_klingon_house_kor"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Koloth: **yes**
        - Set leader flag *"leader_klingon_house_koloth"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Kang: **yes**
        - Set leader flag *"leader_klingon_house_kang"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Dgor: **yes**
        - Set leader flag *"leader_klingon_house_dgor"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Kmpec: **yes**
        - Set leader flag *"leader_klingon_house_kmpec"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Gorkon: **yes**
        - Set leader flag *"leader_klingon_house_gorkon"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Tkuvma: **yes**
        - Set leader flag *"leader_klingon_house_tkuvma"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Noggra: **yes**
        - Set leader flag *"leader_klingon_house_noggra"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Palkar: **yes**
        - Set leader flag *"leader_klingon_house_palkar"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Targesh: **yes**
        - Set leader flag *"leader_klingon_house_targesh"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Vrag: **yes**
        - Set leader flag *"leader_klingon_house_vrag"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Ktohmaag: **yes**
        - Set leader flag *"leader_klingon_house_ktohmaag"*
      - **1:**
        - **Modifier:**
          - `factor = 0`
          - **None of the following:**
            - **For any country where:**
              - Is House Kruge: **yes**
        - Set leader flag *"leader_klingon_house_kruge"*
- Set Klingon Ruling House: **yes**
- **For every country:**
  - **Where:**
    - Target "klingon ruling house" exists
    - Is Great House Country: **yes**
    - **Not:** Country flag *"klingon_ruling_house"* is set
    - **Not:** Is the same as Target "klingon ruling house"
    - **Opinion Level:**
      - Who: Event Target:Klingon Ruling House
      - Level: at most neutral
  - **Remove Opinion Modifier:**
    - Who: Event Target:Klingon Ruling House
    - Modifier: Ruled by an Allied House
  - Apply opinion modifier *"opinion_ruled_by_a_rival"* towards Target "klingon ruling house"
- **For every country:**
  - **Where:**
    - Target "klingon ruling house" exists
    - Is Great House Country: **yes**
    - **Not:** Country flag *"klingon_ruling_house"* is set
    - **Not:** Is the same as Target "klingon ruling house"
    - **Opinion Level:**
      - Who: Event Target:Klingon Ruling House
      - Level: more than neutral
  - **Remove Opinion Modifier:**
    - Who: Event Target:Klingon Ruling House
    - Modifier: Ruled by a Rival House
  - Apply opinion modifier *"opinion_ruled_by_an_ally"* towards Target "klingon ruling house"

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ruler_set`
- `on_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [`STH_klingon_houses.401`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.401.md) <- **this event**

## Flags set by this event

`leader_klingon_house_antaak`, `leader_klingon_house_dgor`, `leader_klingon_house_duras`, `leader_klingon_house_gorkon`, `leader_klingon_house_kang`, `leader_klingon_house_kmpec`, `leader_klingon_house_koloth`, `leader_klingon_house_konjah`, `leader_klingon_house_kor`, `leader_klingon_house_kruge`, `leader_klingon_house_ktohmaag`, `leader_klingon_house_martok`, `leader_klingon_house_mogh`, `leader_klingon_house_mokai`, `leader_klingon_house_mrek`, `leader_klingon_house_noggra`, `leader_klingon_house_palkar`, `leader_klingon_house_targesh`, `leader_klingon_house_tkuvma`, `leader_klingon_house_vrag`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
