# STH_klingon_houses.400

- **Type:** Event
- **ID:** `STH_klingon_houses.400`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.400](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.400)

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

- Country type is **Great House**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is House Antaak: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_antaak"*
- **If the following is true:**
  - Is House Mogh: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_mogh"*
- **If the following is true:**
  - Is House Mrek: **yes**
  - **FROM:**
    - **Not:** Leader flag *"leader_klingon_house_selected"* is set
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_mrek"*
- **If the following is true:**
  - Is House Mokai: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_mokai"*
- **If the following is true:**
  - Is House Duras: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_duras"*
- **If the following is true:**
  - Is House Gowron: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_gowron"*
- **If the following is true:**
  - Is House Kor: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_kor"*
- **If the following is true:**
  - Is House Kang: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_kang"*
- **If the following is true:**
  - Is House Koloth: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_koloth"*
- **If the following is true:**
  - Is House Konjah: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_konjah"*
- **If the following is true:**
  - Is House Dgor: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_dgor"*
- **If the following is true:**
  - Is House Kmpec: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_kmpec"*
- **If the following is true:**
  - Is House Tkuvma: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_tkuvma"*
- **If the following is true:**
  - Is House Vrag: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_vrag"*
- **If the following is true:**
  - Is House Noggra: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_noggra"*
- **If the following is true:**
  - Is House Palkar: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_palkar"*
- **If the following is true:**
  - Is House Mowga: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_mowga"*
- **If the following is true:**
  - Is House Ktohmaag: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_ktohmaag"*
- **If the following is true:**
  - Is House Kruge: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_kruge"*
- **If the following is true:**
  - Is House Targesh: **yes**
- **Then do:**
  - **The source:**
    - Set leader flag *"leader_klingon_house_targesh"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_spawned`

## Flags set by this event

`leader_klingon_house_antaak`, `leader_klingon_house_dgor`, `leader_klingon_house_duras`, `leader_klingon_house_gowron`, `leader_klingon_house_kang`, `leader_klingon_house_kmpec`, `leader_klingon_house_koloth`, `leader_klingon_house_konjah`, `leader_klingon_house_kor`, `leader_klingon_house_kruge`, `leader_klingon_house_ktohmaag`, `leader_klingon_house_mogh`, `leader_klingon_house_mokai`, `leader_klingon_house_mowga`, `leader_klingon_house_mrek`, `leader_klingon_house_noggra`, `leader_klingon_house_palkar`, `leader_klingon_house_targesh`, `leader_klingon_house_tkuvma`, `leader_klingon_house_vrag`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
