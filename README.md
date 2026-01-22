## Description

Moim złożeniem było by napisany jak naj prościej i przejżysciej jak równiez był dobrze otypowany.

- Jako mocka danych zarzeń urzyłem bazy sqlite i nażedzia do jej obsługi typeorm, jest to nażedzie proste i bardzo przyjazne w obsłudze w porównaniu z zwykłymi zapytaniami sql.
- Dane są wygenerowane losowo jako klucz id jest użyty uuid. Dane są pomiędzy datą 2025.1.16 - 19.
- Mock definiujący nazwy kolum oraz filtów jest umieszczony w pliku mock jako obiekty.  Docelowo według mnie powinny być również w bazie danych i generowane na podstawie pobieranych danych (tutaj tego nie robiłem).
- Filrów jest w sumie pięć (data od i do, wiadomość, wybór poszczeulnych leveli oraz level od). Filtr level od jest piorytetowy nad  wyborem poszczeulnych leveli (do przemyślenia czy tak powinno być w tym przypadku).

## Project setup

```bash
 npm install
```

## Compile and run the project

```bash
# development
 npm run start

# watch mode
 npm run start:dev

```

- projekt uruchomi się w pod adresem localhost:4000
