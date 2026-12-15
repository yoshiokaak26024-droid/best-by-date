```mermaid
erDiagram
    USERS || --o{ITEMS : "所有"
    USERS{
        int user_id PK
        varchar email UK
        varchar password_hash
    }
    ITEMS{
        int item_id PK
        varchar item_name
        date expiration_date
        int user_id FK
    }
```

# 設計意図

- USERの構成要素は、ユーザーid、パスワード、メールアドレス。
- ITEMSの構成要素は、アイテム名、消費期限、そして所持するユーザーID(紐付けのため)
- USERはアイテムを複数持ちうるが、逆に1つのアイテムには1人のUSERしか持ちえない。
- ただし、初期状態など、USERがアイテムを登録していないと言うことはある(仕様通り)のため、関係としては、1対0以上の多がふさわしいと判断。
- password_hashはべつな型の取り方があるかもしれない（知識不足）
- expiration_dateは、日付順の並び替えが必要になるため、date型。

