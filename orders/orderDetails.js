function order(orderId) {
    /**Here comes orde details code logic */
    console.info('Order ID = '+orderId);
    /**get order infos */
    fetch(orderId)
        .then(result)
        .catch(error)
        .finally();
}