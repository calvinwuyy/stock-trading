package com.portfolio.model;

import java.time.Instant;

public class Transaction {
    private Long id;
    private String symbol;
    private int shares;
    private double price;
    private String side; // BUY or SELL
    private Instant timestamp;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSymbol() { return symbol; }
    public void setSymbol(String symbol) { this.symbol = symbol; }

    public int getShares() { return shares; }
    public void setShares(int shares) { this.shares = shares; }

    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }

    public String getSide() { return side; }
    public void setSide(String side) { this.side = side; }

    public Instant getTimestamp() { return timestamp; }
    public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }
}
