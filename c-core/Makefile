CC ?= gcc
CFLAGS ?= -std=c11 -Wall -Wextra -Werror -pedantic -Iinclude
LDFLAGS ?= -lm

BUILD_DIR := build
TEST_BIN := $(BUILD_DIR)/test_fitcal
SRC := src/fitcal.c
TEST_SRC := tests/test_fitcal.c
HEADER := include/fitcal.h

.PHONY: all test clean

all: test

$(BUILD_DIR):
	mkdir -p $(BUILD_DIR)

$(TEST_BIN): $(SRC) $(TEST_SRC) $(HEADER) | $(BUILD_DIR)
	$(CC) $(CFLAGS) $(SRC) $(TEST_SRC) -o $(TEST_BIN) $(LDFLAGS)

test: $(TEST_BIN)
	./$(TEST_BIN)

clean:
	rm -rf $(BUILD_DIR)
