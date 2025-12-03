package com.portfolio;

import com.portfolio.service.StockService;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class StockServiceTest {

    @Test
    void returnsZeroForPlaceholder() {
        StockService svc = new StockService();
        assertEquals(0.0, svc.getPrice("AAPL"));
    }
}
