# STH_klingon_mechanics_new.200

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.200`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.200](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics2.txt`

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**
- **FROM:**
  - Leader Class: Scientist OR Leader Class: Commander OR Leader Class: Official OR Leader Class: Legendary Leader
  - **None of these:**
    - Leader flag *"leader_klingon_house_selected"* is set
    - Leader flag *"gowronLeader"* is set
    - Has trait **House of M'rek**
    - Has trait **House of Duras**
    - Has trait **House of Mogh**
    - Has trait **House of Martok**
    - Has trait **House of Antaak**
    - Has trait **House of Konjah**
    - Has trait **House of Kor**
    - Has trait **House of Koloth**
    - Has trait **House of Kang**
    - Has trait **House of D'Ghor**
    - Has trait **House of K'mpec**
    - Has trait **House of Gorkon**
    - Has trait **House of T'kuvma**
    - Has trait **House of Noggra**
    - Has trait **House of Palkar**
    - Has trait **House of Targesh**
    - Has trait **House of Vrag**
    - Has trait **House of K'toh-maag**
    - Has trait **House of Kruge**
    - Has trait **House of Gowron**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Randomly choose one of:**
    - **1:**
      - **Modifier:**
        - `factor = 1000`
        - Leader flag *"leader_klingon_house_selected"* is set
    - **1:**
      - Set leader flag *"leader_klingon_house_mrek"*
      - Gain trait: **House of M'rek**
    - **1:**
      - Set leader flag *"leader_klingon_house_duras"*
      - Gain trait: **House of Duras**
    - **1:**
      - Set leader flag *"leader_klingon_house_mogh"*
      - Gain trait: **House of Mogh**
    - **1:**
      - Set leader flag *"leader_klingon_house_martok"*
      - Gain trait: **House of Martok**
    - **1:**
      - Set leader flag *"leader_klingon_house_antaak"*
      - Gain trait: **House of Antaak**
    - **1:**
      - Set leader flag *"leader_klingon_house_mokai"*
      - Gain trait: **House of Mo'Kai**
    - **1:**
      - Set leader flag *"leader_klingon_house_konjah"*
      - Gain trait: **House of Konjah**
    - **1:**
      - Set leader flag *"leader_klingon_house_kor"*
      - Gain trait: **House of Kor**
    - **1:**
      - Set leader flag *"leader_klingon_house_koloth"*
      - Gain trait: **House of Koloth**
    - **1:**
      - Set leader flag *"leader_klingon_house_kang"*
      - Gain trait: **House of Kang**
    - **1:**
      - Set leader flag *"leader_klingon_house_dgor"*
      - Gain trait: **House of D'Ghor**
    - **1:**
      - Set leader flag *"leader_klingon_house_kmpec"*
      - Gain trait: **House of K'mpec**
    - **1:**
      - Set leader flag *"leader_klingon_house_gorkon"*
      - Gain trait: **House of Gorkon**
    - **1:**
      - Set leader flag *"leader_klingon_house_tkuvma"*
      - Gain trait: **House of T'kuvma**
    - **1:**
      - Set leader flag *"leader_klingon_house_noggra"*
      - Gain trait: **House of Noggra**
    - **1:**
      - Set leader flag *"leader_klingon_house_palkar"*
      - Gain trait: **House of Palkar**
    - **1:**
      - Set leader flag *"leader_klingon_house_targesh"*
      - Gain trait: **House of Targesh**
    - **1:**
      - Set leader flag *"leader_klingon_house_vrag"*
      - Gain trait: **House of Vrag**
    - **1:**
      - Set leader flag *"leader_klingon_house_ktohmaag"*
      - Gain trait: **House of K'toh-maag**
    - **1:**
      - Set leader flag *"leader_klingon_house_kruge"*
      - Gain trait: **House of Kruge**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_spawned`

## Flags set by this event

`leader_klingon_house_antaak`, `leader_klingon_house_dgor`, `leader_klingon_house_duras`, `leader_klingon_house_gorkon`, `leader_klingon_house_kang`, `leader_klingon_house_kmpec`, `leader_klingon_house_koloth`, `leader_klingon_house_konjah`, `leader_klingon_house_kor`, `leader_klingon_house_kruge`, `leader_klingon_house_ktohmaag`, `leader_klingon_house_martok`, `leader_klingon_house_mogh`, `leader_klingon_house_mokai`, `leader_klingon_house_mrek`, `leader_klingon_house_noggra`, `leader_klingon_house_palkar`, `leader_klingon_house_targesh`, `leader_klingon_house_tkuvma`, `leader_klingon_house_vrag`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
