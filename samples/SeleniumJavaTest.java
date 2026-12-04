package com.example.tests;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

public class SeleniumJavaTest {
    public static void main(String[] args) {
        // Setup Chrome driver
        System.setProperty("webdriver.chrome.driver", "/path/to/chromedriver");
        WebDriver driver = new ChromeDriver();
        
        try {
            // Navigate to login page
            driver.get("https://the-internet.herokuapp.com/login");
            
            // Set implicit wait
            driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(5));
            
            // Locate login elements
            WebElement usernameField = driver.findElement(By.id("username"));
            WebElement passwordField = driver.findElement(By.name("password"));
            WebElement submitButton = driver.findElement(By.cssSelector("button[type='submit']"));
            
            // Perform login actions
            usernameField.sendKeys("tomsmith");
            passwordField.sendKeys("SuperSecretPassword!");
            submitButton.click();
            
            // Explicitly wait for security banner to load
            WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
            WebElement successBanner = wait.until(
                ExpectedConditions.presenceOfElementLocated(By.className("flash.success"))
            );
            
            // Assert and log output
            if (successBanner.isDisplayed() && successBanner.getText().contains("You logged into a secure area!")) {
                System.out.println("TEST PASSED: Successful authentication.");
            } else {
                System.out.println("TEST FAILED: Banner text incorrect.");
            }
            
        } catch (Exception e) {
            System.err.println("Exception encountered: " + e.getMessage());
        } finally {
            // Tear down the driver
            driver.quit();
        }
    }
}
