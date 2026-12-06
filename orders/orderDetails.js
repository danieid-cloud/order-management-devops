function order(orderId) {
    console.info('Order ID = '+orderId);
    /**get order information */
    fetch(orderId)
        .then(result)
        .catch(error)
        .finally()
}