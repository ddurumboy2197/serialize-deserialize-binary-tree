class Node {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function serialize(root) {
    if (!root) return 'X,';
    return root.val + ',' + serialize(root.left) + serialize(root.right);
}

function deserialize(data) {
    const nodes = data.split(',');
    let index = 0;
    function helper() {
        const val = nodes[index++];
        if (val === 'X') return null;
        const node = new Node(parseInt(val));
        node.left = helper();
        node.right = helper();
        return node;
    }
    return helper();
}
```

Kodda `serialize` funksiyasi binary tree ni string ga aylantiradi. Uning ishlashi quyidagicha:

- Agar nodda bo'sh bo'lsa, u "X," ni qaytaradi.
- Boshqa holatda, u nodning qiymatini string ga qo'shadi va undan keyin chap va o'ng filiallarni aylantiradi.

`deserialize` funksiyasi string dan qayta binary tree quradi. Uning ishlashi quyidagicha:

- U string ni nodlarga bo'lishadi.
- Ular uchun `helper` funksiyasini chaqiradi, u nodni yaratadi va undan keyin chap va o'ng filiallarni quradi.
- Agar nod bo'sh bo'lsa, u null ni qaytaradi.
