function orderProduct(product){
    const phone = "919999999999";
    const message = `Hello, I want to order ${product}`;

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    );
}